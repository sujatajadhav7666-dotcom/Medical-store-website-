
// STORE CONTACT DETAILS

// Add the verified WhatsApp number.
// Format: 91 followed by 10-digit mobile number.
const STORE_WHATSAPP = "9529785547";


// PRODUCT DETAILS

// These are sample healthcare/general-store products.
// Confirm actual stock and prices with the shop.

const products = [

    {
        name: "Digital Thermometer",
        icon: "🌡️",
        description: "Digital body temperature thermometer"
    },

    {
        name: "Blood Pressure Monitor",
        icon: "🩺",
        description: "Blood pressure checking device"
    },

    {
        name: "First Aid Kit",
        icon: "🧰",
        description: "Basic first aid supplies"
    },

    {
        name: "Bandages",
        icon: "🩹",
        description: "Adhesive bandages"
    },

    {
        name: "Hand Sanitizer",
        icon: "🧴",
        description: "Hand hygiene product"
    },

    {
        name: "Face Masks",
        icon: "😷",
        description: "Disposable protective masks"
    },

    {
        name: "Baby Care Products",
        icon: "🍼",
        description: "Everyday baby care essentials"
    },

    {
        name: "ORS Sachets",
        icon: "💧",
        description: "Oral rehydration salts"
    },

    {
        name: "Cotton",
        icon: "☁️",
        description: "Medical cotton products"
    },

    {
        name: "Medical Gloves",
        icon: "🧤",
        description: "Disposable medical gloves"
    },

    {
        name: "Personal Care",
        icon: "🧴",
        description: "Daily personal care essentials"
    },

    {
        name: "Hot Water Bag",
        icon: "♨️",
        description: "Hot water bag"
    },

    {
        name: "Paracetamol 500mg",
        icon: "💊",
        description: "Tablet for fever and pain relief"
    },

    {
        name: "Vitamin C Tablets",
        icon: "💊",
        description: "Vitamin C supplement"
    },

    {
        name: "Calcium Tablets",
        icon: "💊",
        description: "Calcium supplement"
    },

    {
        name: "Vitamin D3 Tablets",
        icon: "💊",
        description: "Vitamin D3 supplement"
    },

    {
        name: "Multivitamin Tablets",
        icon: "💊",
        description: "Multivitamin supplement"
    },

    {
        name: "Antacid Tablets",
        icon: "💊",
        description: "For acidity relief"
    },

    {
        name: "ORS Tablets",
        icon: "💊",
        description: "Oral rehydration product"
    },

    {
        name: "Iron Tablets",
        icon: "💊",
        description: "Iron supplement"
    },

    {
        name: "Zinc Tablets",
        icon: "💊",
        description: "Zinc supplement"
    },

    {
        name: "Cough Lozenges",
        icon: "💊",
        description: "Throat soothing lozenges"
    },

];


// DISPLAY PRODUCTS

function displayProducts(list) {

    const productList =
        document.getElementById("productList");

    productList.innerHTML = "";

    if (list.length === 0) {

        productList.innerHTML =
            "<p class='no-result'>No products found. Try another search.</p>";

        return;
    }

    list.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";

        const icon = document.createElement("div");
        icon.className = "product-icon";
        icon.textContent = product.icon;

        const heading = document.createElement("h3");
        heading.textContent = product.name;

        const description = document.createElement("p");
        description.textContent = product.description;

        const button = document.createElement("button");
        button.textContent = "Ask Availability";

        button.addEventListener("click", function() {

            document.getElementById("message").value =
                "Hello, I want to enquire about " +
                product.name + ". Please share availability and price.";

            document.getElementById("contact").scrollIntoView({
                behavior: "smooth"
            });

        });

        card.appendChild(icon);
        card.appendChild(heading);
        card.appendChild(description);
        card.appendChild(button);

        productList.appendChild(card);

    });

}


// SEARCH PRODUCTS

function searchProducts() {

    const searchValue = document
        .getElementById("searchInput")
        .value
        .trim()
        .toLowerCase();

    const filteredProducts = products.filter(function(product) {

        return (
            product.name.toLowerCase().includes(searchValue) ||
            product.description.toLowerCase().includes(searchValue)
        );

    });

    displayProducts(filteredProducts);

}


// SEARCH WHEN TYPING

document.getElementById("searchInput")
    .addEventListener("input", searchProducts);


// WHATSAPP LINKS

function openWhatsApp(message) {

    if (!STORE_WHATSAPP) {

        alert(
            "Please add the verified store WhatsApp number in script.js."
        );

        return;
    }

    const url =
        "https://wa.me/" +
        STORE_WHATSAPP +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank", "noopener");

}


document.getElementById("whatsappLink")
    .addEventListener("click", function(event) {

        event.preventDefault();

        openWhatsApp(
            "Hello Sagar Medical And General Store. I want to enquire about your products."
        );

    });


document.getElementById("contactWhatsApp")
    .addEventListener("click", function(event) {

        event.preventDefault();

        openWhatsApp(
            "Hello Sagar Medical And General Store. Please share your store information."
        );

    });


// CONTACT FORM

document.getElementById("enquiryForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const mobile =
            document.getElementById("mobile").value.trim();

        const message =
            document.getElementById("message").value.trim();

        const fullMessage =
            "Hello Sagar Medical And General Store\n\n" +
            "Name: " + name + "\n" +
            "Mobile: " + mobile + "\n" +
            "Message: " + message;

        openWhatsApp(fullMessage);

    });


// LOAD PRODUCTS WHEN WEBSITE OPENS

displayProducts(products);


// CURRENT YEAR

console.log("Sagar Medical Website Loaded Successfully!");