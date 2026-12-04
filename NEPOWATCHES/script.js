"use strict";

/* =====================================
   1. PRODUCT INFORMATION
===================================== */

const defaultProducts = [
    {id:1, name:"Omega Watch", category:"Watches", price:130000, stock:10, image:"pics/3eba562a4cf440739d80d2a7990b2eab(1).jpg"},
    {id:2, name:"Patek Phillipe Watch", category:"Watches", price:150000, stock:10, image:"pics/0f39723c75114cfa8b8b1906fcbbb0b8.jpg"},
    {id:3, name:"Richard Mille Watch", category:"Watches", price:135000, stock:10, image:"pics/3fda7e584210441ea3f2aa0538e646b4.jpg"},
    {id:4, name:"Grand Carrera Watch", category:"Watches", price:180000, stock:10, image:"pics/0f872027e20e4ddba6b2e0ec53671999.jpg"},
    {id:5, name:"Danielle Wallington Watch", category:"Watches", price:120000, stock:10, image:"pics/3d36d405ae044ca9b93f88d7343d6d9d.jpg"},
    {id:6, name:"Hannah Martin Watch", category:"Watches", price:10000, stock:10, image:"pics/IMG-20261111-WA0001.jpg"},
    {id:7, name:"Poedagar Watch", category:"Watches", price:100000, stock:10, image:"pics/IMG-20261111-WA0002.jpg"},
    {id:8, name:"Quartz Watch", category:"Watches", price:105000, stock:10, image:"pics/IMG-20261111-WA0013.jpg"},
    {id:9, name:"Montblanc Package", category:"Watches", price:165000, stock:10, image:"pics/IMG-20261111-WA0023.jpg"},
    {id:10, name:"Hublot Package", category:"Watches", price:155000, stock:10, image:"pics/IMG-20261111-WA0020.jpg"},
    {id:11, name:"Poedagar Package", category:"Watches", price:145000, stock:10, image:"pics/IMG-20261111-WA0025.jpg"},
    {id:12, name:"CRRJU Package", category:"Watches", price:135000, stock:10, image:"pics/IMG-20261111-WA0027.jpg"},
    {id:13, name:"Poedagar Package", category:"Watches", price:125000, stock:10, image:"pics/IMG-20261111-WA0028.jpg"},
    {id:14, name:"Hannah Martin Package", category:"Watches", price:125000, stock:10, image:"pics/IMG-20261111-WA0029.jpg"},
    {id:15, name:"Poedagar Package", category:"Watches", price:125000, stock:10, image:"pics/IMG-20261111-WA0036.jpg"},
    {id:16, name:"Annie Time Package", category:"Watches", price:125000, stock:10, image:"pics/IMG-20261111-WA0042.jpg"},
    {id:17, name:"Empodium Package", category:"Watches", price:200000, stock:10, image:"pics/IMG-20261111-WA0070.jpg"},
    {id:18, name:"Rolex Package", category:"Watches", price:150000, stock:10, image:"pics/IMG-20261111-WA0063.jpg"},
    {id:19, name:"FoxBox Package", category:"Watches", price:170000, stock:10, image:"pics/IMG-20261111-WA0064.jpg"},
    {id:20, name:"Danielle Wallington Package", category:"Watches", price:190000, stock:10, image:"pics/1af0102a066c409684f6cb978b0bf17a.jpg"},
    {id:21, name:"Poedagar Package", category:"Watches", price:140000, stock:10, image:"pics/0b4d492f4bae4322b5e9343987c4912c.jpg"},
    {id:22, name:"Hannah Martin Package", category:"Watches", price:150000, stock:10, image:"pics/1c37cc3857a04f7ba70790caba8a8edd.jpg"},
    {id:23, name:"Empodium Armani Package", category:"Watches", price:160000, stock:10, image:"pics/IMG-20261111-WA0040.jpg"},
    {id:24, name:"Swarovski Package", category:"Watches", price:165000, stock:10, image:"pics/IMG-20261111-WA0037.jpg"},
    {id:25, name:"Chains And Bracelets", category:"Chains", price:70000, stock:10, image:"pics/IMG-20261111-WA0061.jpg"},
    {id:26, name:"Chains And Bracelets", category:"Chains", price:70000, stock:10, image:"pics/IMG-20261111-WA0068.jpg"},
    {id:27, name:"Chains And Bracelets", category:"Chains", price:70000, stock:10, image:"pics/IMG-20261111-WA0058.jpg"},
    {id:28, name:"Chains And Bracelets", category:"Chains", price:70000, stock:10, image:"pics/IMG-20261111-WA0059.jpg"},
    {id:29, name:"Chains And Bracelets", category:"Chains", price:125000, stock:10, image:"pics/IMG-20261111-WA0059.jpg"}
];


/* =====================================
   2. SAVE AND LOAD WEBSITE INFORMATION
===================================== */

function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);

        return saved
            ? JSON.parse(saved)
            : JSON.parse(JSON.stringify(fallback));

    } catch (error) {
        console.error("Loading error:", error);

        return JSON.parse(JSON.stringify(fallback));
    }
}

function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error("Saving error:", error);
        showToast("Unable to save information.");
    }
}

let products = loadData("nepoProductsV2", defaultProducts);
let cart = loadData("nepoCartV2", []);
// AI-assisted code: OpenAI ChatGPT.
let customerOrders = loadData("nepoOrdersV1", []);
// AI-assisted code: OpenAI ChatGPT.
document.getElementById("orderFulfilment")
    .addEventListener("change", function() {

        const addressBox = document.getElementById("deliveryAddressBox");

        addressBox.classList.toggle(
            "hidden",
            this.value !== "Home Delivery"
        );
    });
let selectedCategory = "All";
let currentImageIndex = 0;

function formatMoney(amount) {
    return "UGX " + Number(amount).toLocaleString("en-UG");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(function() {
        toast.classList.remove("show");
    }, 2500);
}


/* =====================================
   3. DISPLAY PRODUCTS
===================================== */

function displayProducts() {

    const productGrid = document.getElementById("productGrid");

    const searchText = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    productGrid.innerHTML = "";

    const filteredProducts = products.filter(function(product) {

        const categoryMatch =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const searchMatch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;
    });

    filteredProducts.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)}">
            </div>

            <div class="product-info">

                <h3>${escapeHTML(product.name)}</h3>

                <div class="product-meta">

                    <span class="price">
                        ${formatMoney(product.price)}
                    </span>

                    <span class="stock">
                        Stock: ${product.stock}
                    </span>

                </div>

                <div class="product-actions">

    <button
        class="small-btn primary add-button"
        ${product.stock < 1 ? "disabled" : ""}>
        Add to Bag
    </button>

    ${sessionStorage.getItem("nepoOwnerLoggedIn") === "true" ? `
        <button class="small-btn edit-button">Edit</button>
        <button class="small-btn delete-button">Delete</button>
    ` : ""}

</div>

            </div>
        `;

        card.querySelector(".product-image")
            .addEventListener("click", function() {
                openLightbox(product.id);
            });

        card.querySelector(".add-button")
            .addEventListener("click", function() {
                addToCart(product.id);
            });
const editButton = card.querySelector(".edit-button");

if (editButton) {
    editButton.addEventListener("click", function() {
        editProduct(product.id);
    });
}

const deleteButton = card.querySelector(".delete-button");

if (deleteButton) {
    deleteButton.addEventListener("click", function() {
        deleteProduct(product.id);
    });
}
        productGrid.appendChild(card);
    });

    document.getElementById("emptyState")
        .classList.toggle("hidden", filteredProducts.length > 0);
}


/* =====================================
   4. SEARCH AND CATEGORY FILTERS
===================================== */

document.getElementById("categoryFilters")
    .addEventListener("click", function(event) {

        const button = event.target.closest("[data-category]");

        if (!button) return;

        selectedCategory = button.dataset.category;

        document.querySelectorAll(".filter-btn")
            .forEach(function(filter) {
                filter.classList.remove("selected");
            });

        button.classList.add("selected");

        displayProducts();
    });

document.getElementById("searchInput")
    .addEventListener("input", displayProducts);


/* =====================================
   5. SHOPPING BAG
===================================== */

function addToCart(id) {

    const product = products.find(function(item) {
        return item.id === id;
    });

    if (!product || product.stock < 1) {
        showToast("This product is out of stock.");
        return;
    }

    const existingItem = cart.find(function(item) {
        return item.productId === id;
    });

    if (existingItem) {

        if (existingItem.quantity >= product.stock) {
            showToast("Available stock limit reached.");
            return;
        }

        existingItem.quantity++;

    } else {

        cart.push({
            productId: id,
            quantity: 1
        });

    }

    saveData("nepoCartV2", cart);

    renderCart();

    showToast("Product added to shopping bag.");
}


function renderCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;
    let totalItems = 0;

    cart = cart.filter(function(item) {
        return products.some(function(product) {
            return product.id === item.productId;
        });
    });

    cart.forEach(function(item) {

        const product = products.find(function(p) {
            return p.id === item.productId;
        });

        if (!product) return;

        total += product.price * item.quantity;
        totalItems += item.quantity;

        const row = document.createElement("div");

        row.className = "cart-row";

        row.innerHTML = `
            <div>

                <strong>${escapeHTML(product.name)}</strong>

                <p>${formatMoney(product.price)}</p>

                <button class="minus">−</button>

                <span>${item.quantity}</span>

                <button class="plus">+</button>

                <button class="remove">Remove</button>

            </div>

            <strong>
                ${formatMoney(product.price * item.quantity)}
            </strong>
        `;

        row.querySelector(".minus")
            .addEventListener("click", function() {
                changeQuantity(product.id, -1);
            });

        row.querySelector(".plus")
            .addEventListener("click", function() {
                changeQuantity(product.id, 1);
            });

        row.querySelector(".remove")
            .addEventListener("click", function() {
                removeFromCart(product.id);
            });

        cartItems.appendChild(row);
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your shopping bag is empty.</p>";
    }

    document.getElementById("cart-count").textContent = totalItems;

    document.getElementById("dashboardCart").textContent = totalItems;

    document.getElementById("cartTotal").textContent =
        formatMoney(total);

    saveData("nepoCartV2", cart);
}


function changeQuantity(id, change) {

    const item = cart.find(function(product) {
        return product.productId === id;
    });

    const product = products.find(function(p) {
        return p.id === id;
    });

    if (!item || !product) return;

    const newQuantity = item.quantity + change;

    if (newQuantity <= 0) {
        removeFromCart(id);
        return;
    }

    if (newQuantity > product.stock) {
        showToast("Not enough stock available.");
        return;
    }

    item.quantity = newQuantity;

    saveData("nepoCartV2", cart);

    renderCart();
}


function removeFromCart(id) {

    cart = cart.filter(function(item) {
        return item.productId !== id;
    });

    saveData("nepoCartV2", cart);

    renderCart();
}


/* =====================================
   6. OPEN AND CLOSE SHOPPING BAG
===================================== */

function openCart() {

    document.getElementById("cartDrawer")
        .classList.add("open");

    document.getElementById("cartOverlay")
        .classList.remove("hidden");
}

function closeCart() {

    document.getElementById("cartDrawer")
        .classList.remove("open");

    document.getElementById("cartOverlay")
        .classList.add("hidden");
}

document.getElementById("cartButton")
    .addEventListener("click", openCart);

document.getElementById("closeCart")
    .addEventListener("click", closeCart);

document.getElementById("cartOverlay")
    .addEventListener("click", closeCart);

/* =====================================
   7. CUSTOMER CHECKOUT AND ORDERS
   AI-assisted code: OpenAI ChatGPT.
===================================== */

document.getElementById("checkoutButton")
    .addEventListener("click", function() {

        const feedback = document.getElementById("checkoutFeedback");

        const customerName = document
            .getElementById("orderCustomerName")
            .value.trim();

        const customerPhone = document
            .getElementById("orderCustomerPhone")
            .value.trim();

        if (cart.length === 0) {
            feedback.textContent = "Your shopping bag is empty.";
            return;
        }

        if (!customerName || !customerPhone) {
            feedback.textContent =
                "Please enter your name and phone number.";
            return;
        }

        let orderTotal = 0;
        let orderProducts = [];

        for (const item of cart) {

            const product = products.find(function(p) {
                return p.id === item.productId;
            });

            if (!product || product.stock < item.quantity) {
                feedback.textContent =
                    "Sorry, the available stock is not enough.";
                return;
            }

            orderTotal += product.price * item.quantity;

            orderProducts.push({
                name: product.name,
                price: product.price,
                quantity: item.quantity
            });
        }

        // AI-assisted code: OpenAI ChatGPT.
const fulfilmentMethod =
    document.getElementById("orderFulfilment").value;

const deliveryAddress =
    document.getElementById("orderDeliveryAddress").value.trim();

if (!fulfilmentMethod) {
    feedback.textContent = "Please choose delivery or shop collection.";
    return;
}

if (fulfilmentMethod === "Home Delivery" && !deliveryAddress) {
    feedback.textContent = "Please enter your delivery address.";
    return;
}

const newOrder = {
    id: Date.now(),
    customerName: customerName,
    customerPhone: customerPhone,
    products: orderProducts,
    total: orderTotal,
    fulfilmentMethod: fulfilmentMethod,
    deliveryAddress: deliveryAddress,
    date: new Date().toLocaleString(),
    status: "Pending"
};

        customerOrders.push(newOrder);

        // Reduce stock after the order is recorded.
        cart.forEach(function(item) {

            const product = products.find(function(p) {
                return p.id === item.productId;
            });

            product.stock -= item.quantity;
        });

        saveData("nepoOrdersV1", customerOrders);
        saveData("nepoProductsV2", products);

        cart = [];

        saveData("nepoCartV2", cart);

        document.getElementById("orderCustomerName").value = "";
        document.getElementById("orderCustomerPhone").value = "";

        feedback.textContent =
            "Order recorded. Please send the WhatsApp message to confirm it.";

        renderAll();

        // Prepare the order message for the business WhatsApp.
        let whatsappMessage =
            "NEW NEPOWATCHES ORDER%0A" +
            "Customer: " + encodeURIComponent(customerName) + "%0A" +
            "Phone: " + encodeURIComponent(customerPhone) + "%0A%0A";

        orderProducts.forEach(function(item) {
            whatsappMessage +=
                encodeURIComponent(item.name) +
                " x " + item.quantity +
                " = " + encodeURIComponent(formatMoney(item.price * item.quantity)) +
                "%0A";
        });

        whatsappMessage +=
            "%0ATotal: " + encodeURIComponent(formatMoney(orderTotal));

        window.open(
            "https://wa.me/256745935143?text=" + whatsappMessage,
            "_blank"
        );
    });


/* =====================================
   8. OWNER LOGIN AND LOGOUT
===================================== */

/*
 DEMONSTRATION LOGIN DETAILS:

 Username: Nepo
 Password: nepo123

 Change these values to your preferred credentials.
 This front-end login is for an academic demonstration,
 not secure production authentication.
*/

const OWNER_USERNAME = "Nepo";
const OWNER_PASSWORD = "nepo123";

function updateOwnerAccess() {

    const loggedIn =
        sessionStorage.getItem("nepoOwnerLoggedIn") === "true";

    document.getElementById("dashboard")
        .classList.toggle("hidden", !loggedIn);

    document.getElementById("ownerLogin")
        .classList.toggle("hidden", loggedIn);

    displayProducts();

    if (loggedIn) {
        updateDashboard();
    }
}

document.getElementById("loginForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const username = document.getElementById("adminUsername").value.trim();

        const password = document.getElementById("adminPassword").value;

        const message = document.getElementById("loginMessage");

        if (
            username === OWNER_USERNAME &&
            password === OWNER_PASSWORD
        ) {

            sessionStorage.setItem("nepoOwnerLoggedIn", "true");

            message.textContent = "Login successful.";

            this.reset();

            updateOwnerAccess();

            document.getElementById("dashboard")
                .scrollIntoView({behavior: "smooth"});

        } else {

            message.textContent = "Incorrect username or password.";

        }
    });


document.getElementById("logoutButton")
    .addEventListener("click", function() {

        sessionStorage.removeItem("nepoOwnerLoggedIn");

        updateOwnerAccess();

        document.getElementById("ownerLogin")
            .scrollIntoView({behavior: "smooth"});

        showToast("You have logged out.");
    });


/* =====================================
   9. ADD AND EDIT PRODUCTS
===================================== */

document.getElementById("productForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (sessionStorage.getItem("nepoOwnerLoggedIn") !== "true") {
            showToast("Please log in as the owner first.");
            return;
        }

        const id = document.getElementById("productId").value;

        const name = document.getElementById("productName")
            .value.trim();

        const category = document.getElementById("productCategory").value;

        const price = Number(document.getElementById("productPrice").value);

        const stock = Number(document.getElementById("productStock").value);

        const image = document.getElementById("productImage")
            .value.trim();

        if (
            !name ||
            !Number.isFinite(price) ||
            price <= 0 ||
            !Number.isInteger(stock) ||
            stock < 0
        ) {

            document.getElementById("formMessage").textContent =
                "Please enter valid product information.";

            return;
        }

        if (id) {

            const product = products.find(function(item) {
                return item.id === Number(id);
            });

            if (!product) return;

            product.name = name;
            product.category = category;
            product.price = price;
            product.stock = stock;

            if (image) {
                product.image = image;
            }

            document.getElementById("formMessage").textContent =
                "Product updated successfully.";

        } else {

            const newProduct = {

                id: Date.now(),

                name: name,

                category: category,

                price: price,

                stock: stock,

                image: image || "pics/IMG-20260501-WA0001.jpg"

            };

            products.push(newProduct);

            document.getElementById("formMessage").textContent =
                "Product added successfully.";
        }

        saveData("nepoProductsV2", products);

        resetProductForm();

        renderAll();
    });


function editProduct(id) {

    if (sessionStorage.getItem("nepoOwnerLoggedIn") !== "true") {
        return;
    }

    const product = products.find(function(item) {
        return item.id === id;
    });

    if (!product) return;

    document.getElementById("productId").value = product.id;

    document.getElementById("productName").value = product.name;

    document.getElementById("productCategory").value =
        product.category;

    document.getElementById("productPrice").value = product.price;

    document.getElementById("productStock").value = product.stock;

    document.getElementById("productImage").value = product.image;

    document.getElementById("saveProductBtn").textContent =
        "Save Changes";

    document.getElementById("cancelEditBtn")
        .classList.remove("hidden");

    document.querySelector(".admin-section")
        .scrollIntoView({behavior: "smooth"});
}


function resetProductForm() {

    document.getElementById("productForm").reset();

    document.getElementById("productId").value = "";

    document.getElementById("saveProductBtn").textContent =
        "Add Product";

    document.getElementById("cancelEditBtn")
        .classList.add("hidden");
}


document.getElementById("cancelEditBtn")
    .addEventListener("click", resetProductForm);


/* =====================================
   10. DELETE PRODUCTS
===================================== */

function deleteProduct(id) {

    if (sessionStorage.getItem("nepoOwnerLoggedIn") !== "true") {
        return;
    }

    const product = products.find(function(item) {
        return item.id === id;
    });

    if (!product) return;

    const confirmation = confirm(
        "Are you sure you want to delete " + product.name + "?"
    );

    if (!confirmation) return;

    products = products.filter(function(item) {
        return item.id !== id;
    });

    cart = cart.filter(function(item) {
        return item.productId !== id;
    });

    saveData("nepoProductsV2", products);
    saveData("nepoCartV2", cart);

    renderAll();

    showToast("Product deleted successfully.");
}


/* =====================================
   11. IMAGE GALLERY
===================================== */

function openLightbox(id) {

    currentImageIndex = products.findIndex(function(product) {
        return product.id === id;
    });

    updateLightbox();

    document.getElementById("lightbox")
        .classList.remove("hidden");
}


function updateLightbox() {

    if (products.length === 0) return;

    const product = products[currentImageIndex];

    document.getElementById("lightboxImage").src =
        product.image;

    document.getElementById("lightboxImage").alt =
        product.name;

    document.getElementById("lightboxCaption").textContent =
        product.name;

    document.getElementById("lightboxCount").textContent =
        (currentImageIndex + 1) + " / " + products.length;
}


function previousImage() {

    if (products.length === 0) return;

    currentImageIndex =
        (currentImageIndex - 1 + products.length) % products.length;

    updateLightbox();
}


function nextImage() {

    if (products.length === 0) return;

    currentImageIndex =
        (currentImageIndex + 1) % products.length;

    updateLightbox();
}


function closeLightbox() {

    document.getElementById("lightbox")
        .classList.add("hidden");
}


document.getElementById("imagePrev")
    .addEventListener("click", previousImage);

document.getElementById("imageNext")
    .addEventListener("click", nextImage);

document.getElementById("lightboxClose")
    .addEventListener("click", closeLightbox);

document.getElementById("lightbox")
    .addEventListener("click", function(event) {

        if (event.target.id === "lightbox") {
            closeLightbox();
        }
    });


document.addEventListener("keydown", function(event) {

    const gallery = document.getElementById("lightbox");

    if (gallery.classList.contains("hidden")) return;

    if (event.key === "ArrowLeft") {
        previousImage();
    }

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "Escape") {
        closeLightbox();
    }
});


/* =====================================
   12. BUSINESS DASHBOARD AND CHARTS
===================================== */

let categoryChart = null;
let salesChart = null;
let stockChart = null;
// AI-assisted code: OpenAI ChatGPT.
function displayCustomerOrders() {

    const ownerOrders = document.getElementById("ownerOrders");

    if (customerOrders.length === 0) {
        ownerOrders.innerHTML = "<p>No customer orders yet.</p>";
        return;
    }

    ownerOrders.innerHTML = "";

    customerOrders.slice().reverse().forEach(function(order) {

        const orderBox = document.createElement("div");

        orderBox.className = "customer-order";

        let productList = "";

        order.products.forEach(function(product) {
            productList += `
                <li>
                    ${escapeHTML(product.name)}
                    x ${product.quantity}
                    — ${formatMoney(product.price * product.quantity)}
                </li>
            `;
        });

        orderBox.innerHTML = `
            <h3>Order #${order.id}</h3>

            <p><strong>Customer:</strong>
                ${escapeHTML(order.customerName)}</p>

            <p><strong>Phone:</strong>
                ${escapeHTML(order.customerPhone)}</p>

            <p><strong>Date:</strong>
                ${escapeHTML(order.date)}</p>

            <p><strong>Status:</strong>
                ${escapeHTML(order.status)}</p>

            <ul>${productList}</ul>

            <h3>Total: ${formatMoney(order.total)}</h3>
        `;

        ownerOrders.appendChild(orderBox);
    });
}
function updateDashboard() {

    if (sessionStorage.getItem("nepoOwnerLoggedIn") !== "true") {
        return;
    }

    document.getElementById("totalProducts").textContent =
        products.length;

    const totalStock = products.reduce(function(total, product) {
        return total + Number(product.stock);
    }, 0);

    document.getElementById("stockTotal").textContent =
        totalStock;
document.getElementById("totalOrders").textContent =
    customerOrders.length;

const piecesOrdered = customerOrders.reduce(function(total, order) {
    return total + order.products.reduce(function(sum, product) {
        return sum + product.quantity;
    }, 0);
}, 0);

document.getElementById("piecesOrdered").textContent =
    piecesOrdered;

const totalSales = customerOrders.reduce(function(total, order) {
    return total + order.total;
}, 0);

document.getElementById("totalSales").textContent =
    formatMoney(totalSales);

displayCustomerOrders();
    if (typeof Chart === "undefined") {
        console.warn("Chart.js could not be loaded.");
        return;
    }

    const categories = [
        "Watches",
        "Braceletes",
        "Bangles",
        "Chains",
    ];

    const categoryCounts = categories.map(function(category) {

        return products.filter(function(product) {
            return product.category === category;
        }).length;

    });

    if (categoryChart) categoryChart.destroy();
    if (salesChart) salesChart.destroy();
    if (stockChart) stockChart.destroy();

    categoryChart = new Chart(
        document.getElementById("categoryChart"),
        {
            type: "doughnut",

            data: {
                labels: categories,

                datasets: [{
                    label: "Number of products",

                    data: categoryCounts,

                    backgroundColor: [
                        "#b68b4b",
                        "#34312d",
                        "#d9c7a8",
                        "#8b918b"
                    ]
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        }
    );


    salesChart = new Chart(
        document.getElementById("salesChart"),
        {
            type: "line",

            data: {
                labels: [
                    "January",
                    "February",
                    "March",
                    "April",
                    "May",
                    "June"
                ],

                datasets: [{
                    label: "Sample orders",

                    data: [12, 18, 15, 24, 21, 30],

                    borderColor: "#b68b4b",

                    backgroundColor: "rgba(182,139,75,0.15)",

                    fill: true,

                    tension: 0.4
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        }
    );


    stockChart = new Chart(
        document.getElementById("stockChart"),
        {
            type: "bar",

            data: {
                labels: categories,

                datasets: [{
                    label: "Items in stock",

                    data: categories.map(function(category) {

                        return products
                            .filter(function(product) {
                                return product.category === category;
                            })
                            .reduce(function(total, product) {
                                return total + Number(product.stock);
                            }, 0);

                    }),

                    backgroundColor: "#b68b4b"
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        }
    );
}


/* =====================================
   13. CONTACT FORM
   AI-assisted code: OpenAI ChatGPT.
===================================== */

document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName")
            .value.trim();

        const email = document.getElementById("contactEmail")
            .value.trim();

        const message = document.getElementById("contactMessage")
            .value.trim();

        const feedback = document.getElementById("contactFeedback");

        if (!name || !email || !message) {
            feedback.textContent = "Please complete all fields.";
            return;
        }

        const whatsappText =
            "NEPOWATCHES CUSTOMER MESSAGE%0A" +
            "Name: " + encodeURIComponent(name) + "%0A" +
            "Email: " + encodeURIComponent(email) + "%0A" +
            "Message: " + encodeURIComponent(message);

        window.open(
            "https://wa.me/256745935143?text=" + whatsappText,
            "_blank"
        );

        feedback.textContent =
            "WhatsApp has opened. Press Send there to deliver your message.";
    });

/* =====================================
   14. UPDATE THE WHOLE WEBSITE
===================================== */

function renderAll() {

    displayProducts();

    renderCart();

    updateDashboard();
}


/* =====================================
   15. START THE APPLICATION
===================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();
// Start NEPOWATCHES website.
renderAll();
updateOwnerAccess();
updateOwnerAccess();

renderAll();

console.log("NEPOWATCHES application started successfully.");