/* =====================================
   LEVANNA
   INTERACCIONES PRINCIPALES
===================================== */


/* =====================================
   MENÚ HAMBURGUESA
===================================== */

const menuBtn =
    document.getElementById("menuBtn");

const mainMenu =
    document.getElementById("mainMenu");


menuBtn.addEventListener(
    "click",
    () => {

        const isOpen =
            mainMenu.classList.toggle("show");


        menuBtn.classList.toggle(
            "open",
            isOpen
        );


        menuBtn.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    }
);


/* =====================================
   CERRAR MENÚ AL ELEGIR UNA OPCIÓN
===================================== */

const menuLinks =
    mainMenu.querySelectorAll("a");


menuLinks.forEach(link => {

    link.addEventListener(
        "click",
        () => {

            mainMenu.classList.remove(
                "show"
            );

            menuBtn.classList.remove(
                "open"
            );

            menuBtn.setAttribute(
                "aria-expanded",
                "false"
            );

        }
    );

});


/* =====================================
   BOTÓN VER CATÁLOGO
===================================== */

const catalogBtn =
    document.getElementById("catalogBtn");

const catalogList =
    document.getElementById("catalogList");


catalogBtn.addEventListener(
    "click",
    () => {

        const isOpen =
            catalogList.classList.toggle(
                "show"
            );


        catalogBtn.classList.toggle(
            "open",
            isOpen
        );


        catalogBtn.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    }
);


/* =====================================
   CERRAR CATÁLOGO AL ELEGIR CATEGORÍA
===================================== */

const catalogLinks =
    catalogList.querySelectorAll("a");


catalogLinks.forEach(link => {

    link.addEventListener(
        "click",
        () => {

            catalogList.classList.remove(
                "show"
            );

            catalogBtn.classList.remove(
                "open"
            );

            catalogBtn.setAttribute(
                "aria-expanded",
                "false"
            );

        }
    );

});


/* =====================================
   CERRAR MENÚ AL TOCAR FUERA
===================================== */

document.addEventListener(
    "click",
    event => {

        const clickedMenu =
            mainMenu.contains(
                event.target
            );

        const clickedMenuButton =
            menuBtn.contains(
                event.target
            );


        if (
            !clickedMenu &&
            !clickedMenuButton
        ) {

            mainMenu.classList.remove(
                "show"
            );

            menuBtn.classList.remove(
                "open"
            );

            menuBtn.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    }
);


/* =====================================
   CARRITO LEVANNA
===================================== */

let cart = [];


/* =====================================
   ELEMENTOS DEL CARRITO
===================================== */

const cartBtn =
    document.getElementById("cartBtn");

const cartPanel =
    document.getElementById("cartPanel");

const closeCartBtn =
    document.getElementById(
        "closeCartBtn"
    );

const cartOverlay =
    document.getElementById(
        "cartOverlay"
    );

const cartItems =
    document.getElementById(
        "cartItems"
    );

const cartCount =
    document.getElementById(
        "cartCount"
    );

const cartTotal =
    document.getElementById(
        "cartTotal"
    );

const checkoutBtn =
    document.getElementById(
        "checkoutBtn"
    );

const addCartButtons =
    document.querySelectorAll(
        ".add-cart-btn"
    );


/* =====================================
   GUARDAR CARRITO
===================================== */

function saveCart() {

    localStorage.setItem(
        "levannaCart",
        JSON.stringify(cart)
    );

}


/* =====================================
   CARGAR CARRITO
===================================== */

function loadCart() {

    const savedCart =
        localStorage.getItem(
            "levannaCart"
        );


    if (savedCart) {

        try {

            const parsedCart = JSON.parse(savedCart);

            const currentPrices = new Map(
                Array.from(
                    document.querySelectorAll(".add-cart-btn")
                ).map(button => [
                    button.dataset.name,
                    Number(button.dataset.price)
                ])
            );

            cart = Array.isArray(parsedCart)
                ? parsedCart
                    .filter(item => item && typeof item.name === "string")
                    .map(item => ({
                        name: item.name,
                        price: currentPrices.has(item.name)
                            ? currentPrices.get(item.name)
                            : Number(item.price) || 0,
                        quantity: Math.max(
                            1,
                            Math.floor(Number(item.quantity) || 1)
                        )
                    }))
                : [];

            saveCart();

        } catch (error) {

            cart = [];

        }

    }


    updateCart();

}


/* =====================================
   ABRIR CARRITO
===================================== */

function openCart() {

    cartPanel.classList.add(
        "show"
    );

    cartOverlay.classList.add(
        "show"
    );

    cartPanel.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow =
        "hidden";

}


/* =====================================
   CERRAR CARRITO
===================================== */

function closeCart() {

    cartPanel.classList.remove(
        "show"
    );

    cartOverlay.classList.remove(
        "show"
    );

    cartPanel.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow =
        "";

}


/* =====================================
   ABRIR / CERRAR CARRITO
===================================== */

cartBtn.addEventListener(
    "click",
    openCart
);


closeCartBtn.addEventListener(
    "click",
    closeCart
);


cartOverlay.addEventListener(
    "click",
    closeCart
);


/* =====================================
   AGREGAR PRODUCTO AL CARRITO
===================================== */

addCartButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const name =
                button.dataset.name;

            const price =
                Number(
                    button.dataset.price
                );            const existingProduct =
                cart.find(
                    item =>
                        item.name === name
                );


            if (existingProduct) {

                existingProduct.quantity +=
                    1;

            } else {

                cart.push({

                    name: name,

                    price: price,

                    quantity: 1

                });

            }


            saveCart();

            updateCart();

            openCart();

        }
    );

});


/* =====================================
   ACTUALIZAR CARRITO
===================================== */

function updateCart() {

    cartItems.innerHTML = "";


    let total = 0;

    let totalProducts = 0;


    /* CARRITO VACÍO */

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">

                <span>
                    🌿
                </span>

                <p>
                    Tu carrito está vacío.
                </p>

            </div>
        `;

    }


    /* PRODUCTOS */

    cart.forEach(
        (item, index) => {

            const subtotal =
                item.price *
                item.quantity;


            total += subtotal;

            totalProducts +=
                item.quantity;


            const cartItem =
                document.createElement(
                    "div"
                );


            cartItem.className =
                "cart-item";


            cartItem.innerHTML = `

                <div class="cart-item-info">

                    <h3>
                        ${item.name}
                    </h3>

                    <p>
                        $${item.price}
                        por 100 g
                    </p>

                    <strong>
                        $${subtotal}
                    </strong>

                </div>


                <div class="cart-item-controls">

                    <button
                        type="button"
                        aria-label="Disminuir cantidad"
                        onclick="decreaseItem(${index})"
                    >
                        −
                    </button>


                    <span>
                        ${item.quantity}
                    </span>


                    <button
                        type="button"
                        aria-label="Aumentar cantidad"
                        onclick="increaseItem(${index})"
                    >
                        +
                    </button>


                    <button
                        class="remove-cart-item"
                        type="button"
                        aria-label="Eliminar producto"
                        onclick="removeItem(${index})"
                    >
                        ×
                    </button>

                </div>

            `;


            cartItems.appendChild(
                cartItem
            );

        }
    );


    /* CONTADOR */

    cartCount.textContent =
        totalProducts;


    /* TOTAL */

    cartTotal.textContent =
        `$${total}`;

}


/* =====================================
   AUMENTAR PRODUCTO
===================================== */

function increaseItem(index) {

    if (!cart[index]) {

        return;

    }


    cart[index].quantity += 1;


    saveCart();

    updateCart();

}


/* =====================================
   DISMINUIR PRODUCTO
===================================== */

function decreaseItem(index) {

    if (!cart[index]) {

        return;

    }


    if (
        cart[index].quantity > 1    ) {

        cart[index].quantity -= 1;

    } else {

        cart.splice(
            index,
            1
        );

    }


    saveCart();

    updateCart();

}


/* =====================================
   ELIMINAR PRODUCTO
===================================== */

function removeItem(index) {

    if (!cart[index]) {

        return;

    }


    cart.splice(
        index,
        1
    );


    saveCart();

    updateCart();

}


/* =====================================
   ENVIAR PEDIDO POR WHATSAPP
===================================== */

checkoutBtn.addEventListener(
    "click",
    () => {

        if (cart.length === 0) {

            alert(
                "Tu carrito está vacío."
            );

            return;

        }


        let total = 0;


        let message =
            "Hola, quiero realizar el siguiente pedido en Levanna:\n\n";


        cart.forEach(item => {

            const subtotal =
                item.price *
                item.quantity;


            total += subtotal;


            message +=
                `• ${item.name}\n`;

            message +=
                `Cantidad: ${item.quantity} unidad(es) de 100 g\n`;

            message +=
                `Precio: $${item.price} por cada 100 g\n`;

            message +=
                `Subtotal: $${subtotal}\n\n`;

        });


        message +=
            `TOTAL: $${total}\n\n`;

        message +=
            "Quedo pendiente para confirmar disponibilidad y entrega.";


        const whatsappNumber =
            "524776358516";


        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


        window.open(
            whatsappURL,
            "_blank"
        );

    }
);


/* =====================================
   TECLA ESC
===================================== */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key !==
            "Escape"
        ) {

            return;

        }


        /* CERRAR MENÚ */

        mainMenu.classList.remove(
            "show"
        );

        menuBtn.classList.remove(
            "open"
        );

        menuBtn.setAttribute(
            "aria-expanded",
            "false"
        );


        /* CERRAR CATÁLOGO */

        catalogList.classList.remove(
            "show"
        );

        catalogBtn.classList.remove(
            "open"
        );

        catalogBtn.setAttribute(
            "aria-expanded",
            "false"
        );


        /* CERRAR CARRITO */

        closeCart();

        /* CERRAR DETALLE DEL PRODUCTO */

        closeProductDetails();

    }
);


/* =====================================
   DETALLE DE PRODUCTOS
===================================== */

const productButtons =
    document.querySelectorAll(
        ".details-btn"
    );

const productModal =
    document.getElementById(
        "productModal"
    );

const closeProductModal =
    document.getElementById(
        "closeProductModal"
    );

const productModalBackdrop =
    productModal.querySelector(
        ".product-modal-backdrop"
    );

const modalProductName =
    document.getElementById(
        "modalProductName"
    );

const modalProductDescription =
    document.getElementById(
        "modalProductDescription"
    );

const modalProductPrice =
    document.getElementById(
        "modalProductPrice"
    );

const modalAddBtn =
    document.getElementById(
        "modalAddBtn"
    );


let currentModalProduct = null;/* ABRIR DETALLE */

productButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const name =
                button.dataset.name;

            const price =
                Number(
                    button.dataset.price
                );

            const description =
                button.dataset.description;


            currentModalProduct = {
                name,
                price
            };


            modalProductName.textContent =
                name;

            modalProductPrice.textContent =
                `$${price}`;

            modalProductDescription.textContent =
                description;


            productModal.classList.add(
                "show"
            );

            productModal.setAttribute(
                "aria-hidden",
                "false"
            );

            document.body.style.overflow =
                "hidden";

        }
    );

});


/* CERRAR DETALLE */

function closeProductDetails() {

    productModal.classList.remove(
        "show"
    );

    productModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow =
        "";

}


closeProductModal.addEventListener(
    "click",
    closeProductDetails
);


productModalBackdrop.addEventListener(
    "click",
    closeProductDetails
);


/* =====================================
   AGREGAR DESDE DETALLE
===================================== */

modalAddBtn.addEventListener(
    "click",
    () => {

        if (!currentModalProduct) {

            return;

        }


        const existingProduct =
            cart.find(
                item =>
                    item.name ===
                    currentModalProduct.name
            );


        if (existingProduct) {

            existingProduct.quantity += 1;

        } else {

            cart.push({

                name:
                    currentModalProduct.name,

                price:
                    currentModalProduct.price,

                quantity: 1

            });

        }


        saveCart();

        updateCart();

        closeProductDetails();

        openCart();

    }
);


/* =====================================
   INICIAR LEVANNA
===================================== */

loadCart();