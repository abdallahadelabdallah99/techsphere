
// TechSphere Product Database


// TechSphere Product Database


// TechSphere Product Database

const products = [
    {
        id: "spherephone-x",
        name: "SpherePhone X",
        category: "Smartphone",
        group: "phones",
        price: 799,
        description: "Power in your pocket.",
        image: "/images/spherephone-x.png"
    },
    {
        id: "spherephone-x-pro",
        name: "SpherePhone X Pro",
        category: "Smartphone",
        group: "phones",
        price: 1099,
        description: "Power beyond expectations.",
        image: "/images/spherephone-x-pro.jpg"
    },
    {
        id: "spherebook-pro",
        name: "SphereBook Pro",
        category: "Laptop",
        group: "laptops",
        price: 999,
        description: "Performance without compromise.",
        image: "/images/spherebook-pro.jpg"
    },
    {
        id: "spherebook-air",
        name: "SphereBook Air",
        category: "Laptop",
        group: "laptops",
        price: 799,
        description: "Less weight. More possibilities.",
        image: "/images/spherebook-air.jpg"
    },
    {
        id: "sphereaudio",
        name: "SphereAudio",
        category: "Headphones",
        group: "audio",
        price: 299,
        description: "Immerse yourself in sound.",
        image: "/images/sphereaudio.jpg"
    },
    {
        id: "spherebuds-pro",
        name: "SphereBuds Pro",
        category: "Wireless Earbuds",
        group: "audio",
        price: 179,
        description: "Small size. Incredible sound.",
        image: "/images/spherebuds-pro.jpg"
    },
    {
        id: "spherewatch",
        name: "SphereWatch",
        category: "Smartwatch",
        group: "watches",
        price: 249,
        description: "Your health. Your time.",
        image: "/images/spherewatch.jpg"
    },
    {
        id: "spherewatch-ultra",
        name: "SphereWatch Ultra",
        category: "Smartwatch",
        group: "watches",
        price: 499,
        description: "Built for every adventure.",
        image: "/images/spherewatch-ultra.jpg"
    },
    {
        id: "spherepad-air",
        name: "SpherePad Air",
        category: "Tablet",
        group: "tablets",
        price: 599,
        description: "Creativity without limits.",
        image: "/images/spherepad-air.jpg"
    },
    {
        id: "spherepad-pro",
        name: "SpherePad Pro",
        category: "Tablet",
        group: "tablets",
        price: 999,
        description: "Unleash your creativity.",
        image: "/images/spherepad-pro.jpg"
    },
    {
        id: "spheredisplay",
        name: "SphereDisplay",
        category: "Monitor",
        group: "monitors",
        price: 499,
        description: "See beyond the ordinary.",
        image: "/images/spheredisplay.jpg"
    },
    {
        id: "spheredisplay-pro",
        name: "SphereDisplay Pro",
        category: "Monitor",
        group: "monitors",
        price: 899,
        description: "Every detail. Extraordinary.",
        image: "/images/spheredisplay-pro.jpg"
    },
    {
        id: "spherehome",
        name: "SphereHome",
        category: "Smart Speaker",
        group: "smart-home",
        price: 99,
        description: "Intelligence for your home.",
        image: "/images/spherehome.jpg"
    },
    {
        id: "spherehome-max",
        name: "SphereHome Max",
        category: "Smart Speaker",
        group: "smart-home",
        price: 249,
        description: "Bigger sound. Smarter living.",
        image: "/images/spherehome-max.jpg"
    }
];

// Select the product container

const productList = document.getElementById("product-list");

// Generate product cards automatically

if (productList) {

    products.forEach((product) => {

        const card = document.createElement("article");

        card.className = "explore-card";

        card.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name} ${product.category}"
                loading="lazy"
            >

            <p class="product-category">
                ${product.category}
            </p>

            <h3>${product.name}</h3>

            <p class="product-description">
                ${product.description}
            </p>

            <p class="product-price">
                From $${product.price}
            </p>

            <div class="card-actions">

    <a href="product.html?product=${product.id}"
       class="btn btn-primary"
       aria-label="Learn more about ${product.name}">
        Learn more
    </a>

    <a href="comparison.html?product=${product.id}"
       class="btn btn-outline"
       aria-label="Compare ${product.name}">
        Compare
    </a>

</div>
        `;

        productList.appendChild(card);

    });

}

// Newsletter Form Validation

const newsletterForm =
    document.getElementById("newsletter-form");

const newsletterEmail =
    document.getElementById("newsletter-email");

const newsletterMessage =
    document.getElementById("newsletter-message");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = newsletterEmail.value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {

            newsletterMessage.textContent =
                "Please enter your email address.";

            newsletterMessage.className = "error";

            newsletterEmail.setAttribute("aria-invalid", "true");

            newsletterEmail.focus();

        } else if (!emailPattern.test(email)) {

            newsletterMessage.textContent =
                "Please enter a valid email address.";

            newsletterMessage.className = "error";

            newsletterEmail.setAttribute("aria-invalid", "true");

            newsletterEmail.focus();

        } else {

            newsletterMessage.textContent =
                "Thank you! Your email was accepted.";

            newsletterMessage.className = "success";

            newsletterEmail.removeAttribute("aria-invalid");

            newsletterForm.reset();

        }

    });

    newsletterEmail.addEventListener("input", function () {

        newsletterMessage.textContent = "";

        newsletterMessage.className = "";

        newsletterEmail.removeAttribute("aria-invalid");

    });

}


// TechSphere Product Specifications

const productSpecifications = {

    "spherephone-x": {
        display: "6.7-inch OLED",
        processor: "Sphere A18 Pro",
        battery: "Up to 24 hours",
        storage: "256 GB",
        weight: "210 g",
        connectivity: "5G, Wi-Fi 6",
        material: "Titanium"
    },

    "spherebook-pro": {
        display: "13.6-inch High-Resolution Display",
        processor: "Sphere M4",
        battery: "Up to 18 hours",
        storage: "512 GB SSD",
        weight: "1.24 kg",
        connectivity: "Wi-Fi 6E, Bluetooth",
        material: "Aluminium"
    },

    "sphereaudio": {
        display: "Not applicable",
        processor: "Sphere H2 Audio Chip",
        battery: "Up to 30 hours",
        storage: "Not applicable",
        weight: "250 g",
        connectivity: "Bluetooth 5.3",
        material: "Aluminium and Fabric"
    },

    "spherehome": {
        display: "Not applicable",
        processor: "Sphere S5",
        battery: "Plug-in powered",
        storage: "Not applicable",
        weight: "420 g",
        connectivity: "Wi-Fi, Bluetooth",
        material: "Acoustic Fabric"
    },

    "spherewatch": {
        display: "1.9-inch Always-On OLED",
        processor: "Sphere W9",
        battery: "Up to 36 hours",
        storage: "32 GB",
        weight: "39 g",
        connectivity: "Bluetooth, Wi-Fi, GPS",
        material: "Aluminium"
    },

    "spherepad-air": {
        display: "11-inch OLED Display",
        processor: "Sphere M3",
        battery: "Up to 12 hours",
        storage: "256 GB",
        weight: "460 g",
        connectivity: "Wi-Fi 6E, Bluetooth 5.3",
        material: "Aluminium"
    },

    "spherebuds-pro": {
        display: "Not applicable",
        processor: "Sphere H3 Audio Chip",
        battery: "Up to 30 hours with case",
        storage: "Not applicable",
        weight: "5 g per earbud",
        connectivity: "Bluetooth 5.3",
        material: "Polycarbonate"
    },

    "spheredisplay": {
        display: "27-inch 4K UHD Display",
        processor: "Not applicable",
        battery: "Plug-in powered",
        storage: "Not applicable",
        weight: "6.3 kg",
        connectivity: "USB-C, HDMI, DisplayPort",
        material: "Aluminium"
    },

    "spherephone-x-pro": {
        display: "6.9-inch OLED, 120 Hz",
        processor: "Sphere A19 Pro",
        battery: "Up to 32 hours",
        storage: "512 GB",
        weight: "227 g",
        connectivity: "5G, Wi-Fi 7",
        material: "Titanium"
    },

    "spherebook-air": {
        display: "13.3-inch High-Resolution Display",
        processor: "Sphere M3",
        battery: "Up to 16 hours",
        storage: "256 GB SSD",
        weight: "1.15 kg",
        connectivity: "Wi-Fi 6, Bluetooth",
        material: "Aluminium"
    },

    "spherewatch-ultra": {
        display: "2.1-inch Always-On OLED",
        processor: "Sphere W10 Pro",
        battery: "Up to 72 hours",
        storage: "64 GB",
        weight: "61 g",
        connectivity: "Bluetooth, Wi-Fi, Dual-frequency GPS",
        material: "Titanium"
    },

    "spherepad-pro": {
        display: "13-inch OLED, 120 Hz",
        processor: "Sphere M4 Pro",
        battery: "Up to 14 hours",
        storage: "512 GB",
        weight: "580 g",
        connectivity: "Wi-Fi 7, Bluetooth 5.3",
        material: "Aluminium"
    },

    "spheredisplay-pro": {
        display: "32-inch 6K Display",
        processor: "Not applicable",
        battery: "Plug-in powered",
        storage: "Not applicable",
        weight: "7.5 kg",
        connectivity: "Thunderbolt, USB-C, HDMI",
        material: "Aluminium"
    },

    "spherehome-max": {
        display: "Touch Control Panel",
        processor: "Sphere S9 Audio Chip",
        battery: "Plug-in powered",
        storage: "Not applicable",
        weight: "2.3 kg",
        connectivity: "Wi-Fi 6, Bluetooth 5.3",
        material: "Premium Acoustic Fabric"
    }


};


// Additional Category-Specific Specifications

const additionalSpecifications = {

    "spherephone-x": {
        camera: "48 MP Dual Camera",
        refreshRate: "60 Hz",
        charging: "USB-C, 25W"
    },

    "spherephone-x-pro": {
        camera: "48 MP Triple Pro Camera",
        refreshRate: "120 Hz",
        charging: "USB-C, 45W"
    },

    "spherebook-pro": {
        memory: "16 GB RAM",
        graphics: "10-core GPU",
        ports: "3 USB-C, HDMI, SD Card"
    },

    "spherebook-air": {
        memory: "8 GB RAM",
        graphics: "8-core GPU",
        ports: "2 USB-C, Headphone Jack"
    },

    "sphereaudio": {
        design: "Over-ear",
        noiseCancellation: "Active Noise Cancellation",
        spatialAudio: "Supported",
        charging: "USB-C",
        microphones: "8 microphones"
    },

    "spherebuds-pro": {
        design: "In-ear",
        noiseCancellation: "Adaptive Noise Cancellation",
        spatialAudio: "Supported",
        charging: "USB-C and Wireless",
        microphones: "3 microphones per earbud"
    },

    "spherewatch": {
        health: "Heart rate and sleep tracking",
        gps: "Standard GPS",
        waterResistance: "50 metres"
    },

    "spherewatch-ultra": {
        health: "Heart rate, ECG and sleep tracking",
        gps: "Dual-frequency GPS",
        waterResistance: "100 metres"
    },

    "spherepad-air": {
        memory: "8 GB RAM",
        refreshRate: "60 Hz",
        stylus: "SpherePen support",
        camera: "12 MP Camera"
    },

    "spherepad-pro": {
        memory: "16 GB RAM",
        refreshRate: "120 Hz",
        stylus: "SpherePen Pro support",
        camera: "12 MP Pro Camera"
    },

    "spheredisplay": {
        resolution: "3840 × 2160 — 4K",
        refreshRate: "60 Hz",
        brightness: "500 nits",
        ports: "USB-C, HDMI, DisplayPort"
    },

    "spheredisplay-pro": {
        resolution: "6016 × 3384 — 6K",
        refreshRate: "120 Hz",
        brightness: "1000 nits",
        ports: "Thunderbolt, USB-C, HDMI"
    },

    "spherehome": {
        sound: "Compact 360° Audio",
        microphones: "4 microphones",
        assistant: "Sphere Voice",
        spatialAudio: "Not supported"
    },

    "spherehome-max": {
        sound: "High-Fidelity Spatial Audio",
        microphones: "6 microphones",
        assistant: "Sphere Voice",
        spatialAudio: "Supported"
    }

};

// Merge additional specifications with existing data

Object.entries(additionalSpecifications).forEach(
    ([id, specs]) => {
        Object.assign(productSpecifications[id], specs);
    }
);

// Category-Specific Comparison Fields

const categorySpecifications = {

    phones: [
        ["Display", "display"],
        ["Refresh rate", "refreshRate"],
        ["Processor", "processor"],
        ["Camera system", "camera"],
        ["Storage", "storage"],
        ["Battery life", "battery"],
        ["Charging", "charging"],
        ["Connectivity", "connectivity"],
        ["Weight", "weight"],
        ["Material", "material"]
    ],

    laptops: [
        ["Display", "display"],
        ["Processor", "processor"],
        ["Memory", "memory"],
        ["Graphics", "graphics"],
        ["Storage", "storage"],
        ["Battery life", "battery"],
        ["Ports", "ports"],
        ["Connectivity", "connectivity"],
        ["Weight", "weight"]
    ],

    audio: [
        ["Design", "design"],
        ["Audio processor", "processor"],
        ["Noise cancellation", "noiseCancellation"],
        ["Spatial audio", "spatialAudio"],
        ["Microphones", "microphones"],
        ["Battery life", "battery"],
        ["Charging", "charging"],
        ["Connectivity", "connectivity"],
        ["Weight", "weight"]
    ],

    watches: [
        ["Display", "display"],
        ["Processor", "processor"],
        ["Health tracking", "health"],
        ["GPS", "gps"],
        ["Water resistance", "waterResistance"],
        ["Battery life", "battery"],
        ["Storage", "storage"],
        ["Weight", "weight"],
        ["Material", "material"]
    ],

    tablets: [
        ["Display", "display"],
        ["Refresh rate", "refreshRate"],
        ["Processor", "processor"],
        ["Memory", "memory"],
        ["Storage", "storage"],
        ["Camera", "camera"],
        ["Stylus support", "stylus"],
        ["Battery life", "battery"],
        ["Weight", "weight"]
    ],

    monitors: [
        ["Display", "display"],
        ["Resolution", "resolution"],
        ["Refresh rate", "refreshRate"],
        ["Brightness", "brightness"],
        ["Ports", "ports"],
        ["Weight", "weight"],
        ["Material", "material"]
    ],

    "smart-home": [
        ["Sound system", "sound"],
        ["Audio processor", "processor"],
        ["Microphones", "microphones"],
        ["Voice assistant", "assistant"],
        ["Spatial audio", "spatialAudio"],
        ["Connectivity", "connectivity"],
        ["Weight", "weight"],
        ["Material", "material"]
    ]

};


// Interactive Product Comparison

const productOne = document.getElementById("product-one");
const productTwo = document.getElementById("product-two");

const comparisonOne = document.getElementById("comparison-one");
const comparisonTwo = document.getElementById("comparison-two");

const comparisonSpecs = document.getElementById("comparison-specs");
const comparisonStatus = document.getElementById("comparison-status");

const categoryButtons = document.querySelectorAll(
    ".comparison-categories .category-btn"
);

if (productOne && productTwo) {

    let activeGroup = "phones";

    // Display product information

    function displayProduct(product, container) {

        container.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
                class="comparison-image"
            >

            <h2>${product.name}</h2>

            <p class="comparison-price">
                From $${product.price}
            </p>
            <a href="product.html?product=${product.id}"
   class="btn btn-primary comparison-learn-more">
    Explore ${product.name}
</a>

            <p class="comparison-description">
                ${product.description}
            </p>
        `;

    }

    // Change product category

    function selectCategory(group, preferredProduct = null) {

        const filteredProducts = products.filter(
            product => product.group === group
        );

        if (filteredProducts.length < 2) return;

        activeGroup = group;

        // Update active category button

        categoryButtons.forEach(button => {

            const isActive = button.dataset.group === group;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        // Clear previous dropdown options

        productOne.innerHTML = "";
        productTwo.innerHTML = "";

        // Add compatible products only

        filteredProducts.forEach(product => {

            productOne.add(
                new Option(product.name, product.id)
            );

            productTwo.add(
                new Option(product.name, product.id)
            );

        });

        // Select two different products

        const preferred = filteredProducts.find(
            product => product.id === preferredProduct
        );

        productOne.value = preferred
            ? preferred.id
            : filteredProducts[0].id;

        productTwo.value = filteredProducts.find(
            product => product.id !== productOne.value
        ).id;

        updateComparison();

    }

    // Update selected products and specifications

    function updateComparison(changedProduct = "first") {

        // Prevent comparing the same product

        if (productOne.value === productTwo.value) {

            const alternative = products.find(
                product =>
                    product.group === activeGroup &&
                    product.id !== productOne.value
            );

            if (alternative) {

                if (changedProduct === "second") {
                    productOne.value = alternative.id;
                } else {
                    productTwo.value = alternative.id;
                }

            }

        }

        const firstProduct = products.find(
            product => product.id === productOne.value
        );

        const secondProduct = products.find(
            product => product.id === productTwo.value
        );

        if (!firstProduct || !secondProduct) return;

        displayProduct(firstProduct, comparisonOne);
        displayProduct(secondProduct, comparisonTwo);

        const firstSpecs =
            productSpecifications[firstProduct.id];

        const secondSpecs =
            productSpecifications[secondProduct.id];

        // Technical specifications

        const specifications = categorySpecifications[activeGroup]
    .map(([label, key]) => ({ label, key }));

        comparisonSpecs.innerHTML = "";

        specifications.forEach(spec => {

            const firstValue =
                firstSpecs?.[spec.key] || "Not applicable";

            const secondValue =
                secondSpecs?.[spec.key] || "Not applicable";

            // Hide specifications irrelevant to both products

            if (
                firstValue === "Not applicable" &&
                secondValue === "Not applicable"
            ) return;

            const row = document.createElement("div");

            row.className = "spec-row";

            row.innerHTML = `
                <h3>${spec.label}</h3>

                <div class="spec-values">

                    <p aria-label="${firstProduct.name}: ${spec.label}, ${firstValue}">
                        ${firstValue}
                    </p>

                    <p aria-label="${secondProduct.name}: ${spec.label}, ${secondValue}">
                        ${secondValue}
                    </p>

                </div>
            `;

            comparisonSpecs.appendChild(row);

        });

        comparisonStatus.textContent =
            `Comparing ${firstProduct.name} and ${secondProduct.name}.`;

    }

    // Category button functionality

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectCategory(button.dataset.group);

        });

    });

    // Dropdown functionality

    productOne.addEventListener("change", () => {

        updateComparison("first");

    });

    productTwo.addEventListener("change", () => {

        updateComparison("second");

    });

    // Read selected product from homepage URL

    const urlParams = new URLSearchParams(
        window.location.search
    );

    const selectedProduct = products.find(
        product => product.id === urlParams.get("product")
    );

    // Load initial comparison

    if (selectedProduct) {

        selectCategory(
            selectedProduct.group,
            selectedProduct.id
        );

    } else {

        selectCategory("phones");

    }

}



// Mobile Navigation Menu

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    function setMenu(open) {

        navLinks.classList.toggle("open", open);

        menuToggle.classList.toggle("active", open);

        menuToggle.setAttribute("aria-expanded", String(open));

        menuToggle.setAttribute(
            "aria-label",
            open ? "Close navigation menu" : "Open navigation menu"
        );

    }

    // Open and close the menu

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.contains("open");

        setMenu(!isOpen);

    });

    // Close when a navigation link is selected

    navLinks.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", function () {

            setMenu(false);

        });

    });

    // Close when Escape is pressed

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            navLinks.classList.contains("open")
        ) {

            setMenu(false);

            menuToggle.focus();

        }

    });

    // Reset menu when returning to desktop size

    window.addEventListener("resize", function () {

        if (window.innerWidth > 900) {

            setMenu(false);

        }

    });

}

// Scroll Reveal Animations

if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

    const revealElements = document.querySelectorAll(
        ".hero-laptop .hero-content, " +
        ".tile-content, " +
        ".explore-heading, " +
        ".explore-card, " +
        ".newsletter-content"
    );

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    revealElements.forEach((element) => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}

// =================================
// DYNAMIC PRODUCT DETAILS PAGE
// =================================

const galleryImageCounts = {
    "spherephone-x": 4,
    "spherephone-x-pro": 3,
    "spherebook-pro": 3,
    "spherebook-air": 3,
    "sphereaudio": 4,
    "spherebuds-pro": 3,
    "spherewatch": 4,
    "spherewatch-ultra": 4,
    "spherepad-air": 4,
    "spherepad-pro": 2,
    "spheredisplay": 3,
    "spheredisplay-pro": 3,
    "spherehome": 2,
    "spherehome-max": 2
};
const productDetailPage = document.getElementById("product-main");

if (productDetailPage) {

    // Identify the selected product from the URL

    const detailParams = new URLSearchParams(
        window.location.search
    );

    const selectedId = detailParams.get("product");

    const currentProduct = selectedId
        ? products.find(product => product.id === selectedId)
        : products[0];

    if (!currentProduct) {

        productDetailPage.innerHTML = `
            <div class="product-page-container">
                <h1>Product not found</h1>
                <p>Please select a product from our catalogue.</p>
                <a href="index.html#products" class="back-link">
                    Explore all products
                </a>
            </div>
        `;

    } else {

        // Get the product's technical specifications

        const currentSpecs =
            productSpecifications[currentProduct.id];

        const specFields =
            categorySpecifications[currentProduct.group];

        // Update browser tab title

        document.title =
            `${currentProduct.name} | TechSphere`;

        // Update product information

        document.getElementById("detail-name").textContent =
            currentProduct.name;

        document.getElementById("detail-category").textContent =
            currentProduct.category;

        document.getElementById("detail-description").textContent =
            currentProduct.description;

        document.getElementById("detail-price").textContent =
            `From $${currentProduct.price.toLocaleString("en-US")}`;

        // Update main product image

        const galleryImage = document.getElementById("gallery-image");
const galleryPrev = document.getElementById("gallery-prev");
const galleryNext = document.getElementById("gallery-next");
const galleryThumbnails = document.getElementById("gallery-thumbnails");
const galleryCounter = document.getElementById("gallery-counter");
// Match gallery background to selected images
galleryImage.addEventListener("load", () => {
    const galleryMain = galleryImage.closest(".gallery-main");

    const needsBackgroundFix =
        currentProduct.id === "spheredisplay-pro" ||
        galleryImage.src.endsWith("/spherewatch-ultra-3.jpg");

    if (!needsBackgroundFix) {
        galleryMain.style.removeProperty("background");
        galleryImage.style.removeProperty("filter");
        return;
    }

    galleryImage.style.filter = "none";

    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;

    const ctx = canvas.getContext("2d");

    ctx.drawImage(galleryImage, 0, 0, 1, 1, 0, 0, 1, 1);

    const pixel = ctx.getImageData(0, 0, 1, 1).data;

    galleryMain.style.background =
        `rgb(${pixel[0]}, ${pixel[1]}, ${pixel[2]})`;
});

// Prepare product images
const galleryImages = [currentProduct.image];

const imageCount = galleryImageCounts[currentProduct.id] || 1;

for (let i = 2; i <= imageCount; i++) {
    galleryImages.push(`/images/${currentProduct.id}-${i}.jpg`);
}

let currentImageIndex = 0;

// Update the gallery
function updateGallery() {
    galleryImage.src = galleryImages[currentImageIndex];

    galleryImage.alt =
        `${currentProduct.name} - View ${currentImageIndex + 1}`;

    galleryCounter.textContent =
        `${currentImageIndex + 1} / ${galleryImages.length}`;

    galleryThumbnails.querySelectorAll("button").forEach((button, index) => {
        button.classList.toggle("active", index === currentImageIndex);

        button.setAttribute(
            "aria-pressed",
            String(index === currentImageIndex)
        );
    });
}

// Create clickable thumbnails
galleryThumbnails.innerHTML = "";

galleryImages.forEach((image, index) => {
    const thumbnail = document.createElement("button");

    thumbnail.type = "button";
    thumbnail.className = "gallery-thumbnail";

    thumbnail.setAttribute(
        "aria-label",
        `View image ${index + 1}`
    );

    thumbnail.innerHTML = `
        <img src="${image}" alt="" loading="lazy">
    `;

    thumbnail.addEventListener("click", () => {
        currentImageIndex = index;
        updateGallery();
    });

    galleryThumbnails.appendChild(thumbnail);
});

// Previous image
galleryPrev.addEventListener("click", () => {
    currentImageIndex =
        (currentImageIndex - 1 + galleryImages.length)
        % galleryImages.length;

    updateGallery();
});

// Next image
galleryNext.addEventListener("click", () => {
    currentImageIndex =
        (currentImageIndex + 1) % galleryImages.length;

    updateGallery();
});

// Show the navigation buttons
galleryPrev.hidden = galleryImages.length <= 1;
galleryNext.hidden = galleryImages.length <= 1;

// Display the first image
updateGallery();
// Available product colors

const productColors = {
    "spherephone-x": [
        ["Natural Titanium", "#ada79c"],
        ["Black", "#29292b"],
        ["Desert Gold", "#cfaf94"]
    ],

    "spherephone-x-pro": [
        ["Black", "#29292b"],
        ["Burgundy", "#62313f"],
        ["Sky Blue", "#b8cde3"]
    ],

    "spherebook-pro": [
        ["Space Black", "#303034"],
        ["Silver", "#d4d4d4"]
    ],

    "spherebook-air": [
        ["Starlight", "#e5dac4"],
        ["Sky Blue", "#b8d0dc"],
        ["Midnight", "#252d3a"]
    ],

    "sphereaudio": [
        ["Blue", "#829bb5"],
        ["Green", "#b7c8ad"],
        ["Black", "#303238"],
        ["Orange", "#e8a17e"]
    ],

    "spherebuds-pro": [
        ["White", "#ffffff"]
    ],

    "spherewatch": [
        ["Midnight", "#292d33"],
        ["Starlight", "#e4dace"]
    ],

    "spherewatch-ultra": [
        ["Black", "#292929"],
        ["Ocean Blue", "#294453"],
        ["Orange", "#f47721"]
    ],

    "spherepad-air": [
        ["Space Gray", "#77777d"],
        ["Purple", "#c8bfd7"]
    ],

    "spherepad-pro": [
        ["Silver", "#d4d4d4"],
        ["Space Black", "#292929"]
    ],

    "spheredisplay": [
        ["Blue", "#a6c7d9"],
        ["Pink", "#df6686"]
    ],

    "spheredisplay-pro": [
        ["Silver", "#d4d4d4"]
    ],

    "spherehome": [
        ["Black", "#303030"],
        ["White", "#ffffff"]
    ],

    "spherehome-max": [
        ["Black", "#303030"],
        ["White", "#ffffff"]
    ]
};

// Color selector elements

const colorSection = document.getElementById("product-colors");
const colorOptions = document.getElementById("color-options");
const selectedColor = document.getElementById("selected-color");

const availableColors = productColors[currentProduct.id] || [];

if (availableColors.length > 0) {

    colorSection.hidden = false;
    colorOptions.innerHTML = "";

    availableColors.forEach(([name, hex], index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "color-swatch";

        button.style.setProperty("--swatch-color", hex);

        button.setAttribute("aria-label", name);
        button.setAttribute("aria-pressed", String(index === 0));
        button.title = name;

        if (index === 0) {
            button.classList.add("active");
            selectedColor.textContent = `Color: ${name}`;
        }

        button.addEventListener("click", () => {

            colorOptions.querySelectorAll("button").forEach(item => {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            selectedColor.textContent = `Color: ${name}`;
        });

        colorOptions.appendChild(button);
    });
}

        // Connect the Compare button

        document.getElementById("detail-compare").href =
            `comparison.html?product=${currentProduct.id}`;

        // Display product highlights

        const highlightsContainer =
            document.getElementById("detail-highlights");

        const highlights = specFields
            .filter(([label, key]) =>
                currentSpecs[key] &&
                currentSpecs[key] !== "Not applicable"
            )
            .slice(0, 4);

        highlights.forEach(([label, key]) => {

            const item = document.createElement("li");

            item.textContent =
                `${label}: ${currentSpecs[key]}`;

            highlightsContainer.appendChild(item);

        });

        // Generate detailed technical specifications

        const specificationsContainer =
            document.getElementById("detail-specs");

        specFields.forEach(([label, key]) => {

            const value = currentSpecs[key];

            if (!value || value === "Not applicable") return;

            const row = document.createElement("div");

            row.className = "detail-spec-row";

            const term = document.createElement("dt");

            term.textContent = label;

            const description = document.createElement("dd");

            description.textContent = value;

            row.appendChild(term);

            row.appendChild(description);

            specificationsContainer.appendChild(row);

        });

    }

}
