/* =====================================================
   LEVANNA
   Carrito, buscador, menú, cupón y Analytics
===================================================== */

let cart = [];

/* =====================================================
   ELEMENTOS
===================================================== */

const cartBtn = document.getElementById("cartBtn");
const cartPanel = document.getElementById("cartPanel");
const closeCartBtn = document.getElementById("closeCartBtn");

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

const whatsappBtn = document.getElementById("whatsappBtn");

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

const searchInput = document.getElementById("searchInput");
const productCards = document.querySelectorAll(".product-card");

const menuLinks = document.querySelectorAll(".main-menu a");
const couponBtn = document.querySelector(".coupon-btn");

/* =====================================================
   ANALYTICS
===================================================== */

function sendAnalyticsEvent(eventName, eventData = {}) {
  if (typeof gtag === "function") {
    gtag("event", eventName, eventData);
  }
}

/* =====================================================
   GUARDAR Y CARGAR CARRITO
===================================================== */

function saveCart() {
  localStorage.setItem("levannaCart", JSON.stringify(cart));
}

function loadCart() {
  try {
    const savedCart = localStorage.getItem("levannaCart");

    if (savedCart) {
      const parsedCart = JSON.parse(savedCart);

      if (Array.isArray(parsedCart)) {
        cart = parsedCart;
      }
    }
  } catch (error) {
    console.error("No se pudo cargar el carrito:", error);
    cart = [];
  }

  updateCart();
}

/* =====================================================
   AGREGAR PRODUCTO
===================================================== */

function addToCart(name, price) {
  const existingProduct = cart.find(item => item.name === name);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({
      name,
      price,
      quantity: 1
    });
  }

  saveCart();
  updateCart();
  openCart();

  sendAnalyticsEvent("agregar_carrito", {
    producto: name,
    precio: price,
    moneda: "MXN"
  });
}

/* =====================================================
   ACTUALIZAR CARRITO
===================================================== */

function updateCart() {
  if (!cartItems || !cartTotal || !cartCount) {
    return;
  }

  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <p>Tu carrito está vacío.</p>
        <span>Agrega tus jabones favoritos 🌿</span>
      </div>
    `;
  }

  cart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;

    total += subtotal;
    count += item.quantity;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    cartItem.innerHTML = `
      <p>
        <strong>${item.name}</strong>
      </p>

      <p>
        $${item.price} × ${item.quantity}
      </p>

      <p>
        Subtotal: $${subtotal}
      </p>

      <div class="cart-item-actions">
        <button
          type="button"
          onclick="decreaseItem(${index})"
          aria-label="Disminuir cantidad"
        >
          −
        </button>

        <button
          type="button"
          onclick="increaseItem(${index})"
          aria-label="Aumentar cantidad"
        >
          +
        </button>

        <button
          type="button"
          onclick="removeItem(${index})"
          aria-label="Quitar producto"
        >
          Quitar
        </button>
      </div>
    `;

    cartItems.appendChild(cartItem);
  });

  cartTotal.textContent = `Total: $${total}`;
  cartCount.textContent = count;
}

/* =====================================================
   CAMBIAR CANTIDADES
===================================================== */

function increaseItem(index) {
  if (!cart[index]) {
    return;
  }

  cart[index].quantity += 1;

  saveCart();
  updateCart();
}

function decreaseItem(index) {
  if (!cart[index]) {
    return;
  }

  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    cart.splice(index, 1);
  }

  saveCart();
  updateCart();
}

function removeItem(index) {
  if (!cart[index]) {
    return;
  }

  const removedProduct = cart[index].name;

  cart.splice(index, 1);

  saveCart();
  updateCart();

  sendAnalyticsEvent("quitar_carrito", {
    producto: removedProduct
  });
}

/* =====================================================
   ABRIR Y CERRAR CARRITO
===================================================== */

function openCart() {
  if (!cartPanel) {
    return;
  }

  cartPanel.classList.add("show");
  document.body.classList.add("cart-open");
}

function closeCart() {
  if (!cartPanel) {
    return;
  }

  cartPanel.classList.remove("show");
  document.body.classList.remove("cart-open");
}

if (cartBtn) {
  cartBtn.addEventListener("click", () => {
    if (cartPanel.classList.contains("show")) {
      closeCart();
    } else {
      openCart();
    }
  });
}

if (closeCartBtn) {
  closeCartBtn.addEventListener("click", closeCart);
}

/* Cerrar carrito con la tecla Escape */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();

    if (menu) {
      menu.classList.remove("show");
    }
  }
});

/* =====================================================
   MENÚ DEL CELULAR
===================================================== */

if (menuBtn && menu) {
  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("show");
  });
}

/* Cerrar el menú después de seleccionar una sección */

menuLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (menu) {
      menu.classList.remove("show");
    }
  });
});

/* =====================================================
   BUSCADOR
===================================================== */

let searchTimer;

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const searchText = searchInput.value
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    let visibleProducts = 0;

    productCards.forEach(card => {
      const productTitle = card.querySelector("h3");

      if (!productTitle) {
        return;
      }

      const normalizedName = productTitle.textContent
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

      const matchesSearch = normalizedName.includes(searchText);

      card.style.display = matchesSearch ? "flex" : "none";

      if (matchesSearch) {
        visibleProducts += 1;
      }
    });

    clearTimeout(searchTimer);

    if (searchText.length >= 2) {
      searchTimer = setTimeout(() => {
        sendAnalyticsEvent("buscar_producto", {
          texto_busqueda: searchText,
          resultados: visibleProducts
        });
      }, 700);
    }
  });
}

/* =====================================================
   CUPÓN
===================================================== */

if (couponBtn) {
  couponBtn.addEventListener("click", async () => {
    const couponCode =
      couponBtn.dataset.coupon || "LEVANNA10";

    try {
      await navigator.clipboard.writeText(couponCode);

      couponBtn.textContent = "¡Cupón copiado!";
    } catch (error) {
      couponBtn.textContent = `Cupón: ${couponCode}`;
    }

    sendAnalyticsEvent("usar_cupon", {
      cupon: couponCode
    });

    setTimeout(() => {
      couponBtn.textContent = `Usar cupón: ${couponCode}`;
    }, 2200);
  });
}

/* =====================================================
   PEDIDO POR WHATSAPP
===================================================== */

if (whatsappBtn) {
  whatsappBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }

    let total = 0;

    const orderLines = cart.map(item => {
      const subtotal = item.price * item.quantity;

      total += subtotal;

      return `• ${item.name} x${item.quantity} = $${subtotal}`;
    });

    const message = [
      "Hola, quiero hacer este pedido de Levanna:",
      "",
      ...orderLines,
      "",
      `Total: $${total}`,
      "",
      "Nombre:",
      "Dirección o punto de entrega:",
      "Forma de pago:"
    ].join("\n");

    sendAnalyticsEvent("pedido_whatsapp", {
      valor: total,
      moneda: "MXN",
      cantidad_productos: cart.reduce(
        (sum, item) => sum + item.quantity,
        0
      )
    });

    const phone = "524776358516";
    const whatsappUrl =
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank");
  });
}

/* =====================================================
   MEDIR DESPLAZAMIENTO
===================================================== */

let scrollEventSent = false;

window.addEventListener("scroll", () => {
  const pageHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  if (pageHeight <= 0) {
    return;
  }

  const scrollPercentage =
    Math.round((window.scrollY / pageHeight) * 100);

  if (scrollPercentage >= 90 && !scrollEventSent) {
    scrollEventSent = true;

    sendAnalyticsEvent("pagina_completa", {
      porcentaje: scrollPercentage
    });
  }
});

/* =====================================================
   INICIAR
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  loadCart();
});