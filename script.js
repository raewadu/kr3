const products = [
    {
        name: "iPhone 17",
        image: "https://fishka.kg/image/cache/catalog/Products/Smartphone/Apple/iPhone%2017/1-500x500.jpg",
        price: 100,
        description: "6,3-дюймовый OLED-дисплей 120 Гц, чип A19, камера 48+48 Мп.",
        rating: 5
    },
    {
        name: "Samsung Galaxy S25",
        image: "https://www.myphone.kg/cache/files/26520.jpg_w800_h800_resize.jpg?t=1769972772",
        price: 150,
        description: "AMOLED 144 Гц, Snapdragon Gen 4, камера 200 Мп.",
        rating: 4
    },
    {
        name: "Xiaomi Mi 14",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHAGfwYbn7aCIAXET80EFJapxnDBdDMzDmEA&s",
        price: 120,
        description: "6,5-дюймовый экран, процессор Snapdragon, камера 108 Мп.",
        rating: 4
    },
    {
        name: "OnePlus 12",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZfrGFpkyaEFpH0fwZZWOOr6yc32zR9x_2fg&s",
        price: 130,
        description: "6,7-дюймовый AMOLED, 120 Гц, процессор Snapdragon 8 Gen 3.",
        rating: 5
    },
    {
        name: "Google Pixel 10",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxWgpWV5zpA6vrP_IAARGU7ybT2g7ee1dw8g&s",
        price: 110,
        description: "Чистый Android, отличная камера, OLED-дисплей.",
        rating: 4
    },
    {
        name: "Huawei P60",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWRjL_f21A9j1x8xtJOBZgkc7pdv_cwl74bw&s",
        price: 140,
        description: "OLED-дисплей, Kirin чип, тройная камера 50+50+50 Мп.",
        rating: 3
    },
    {
        name: "iPad Pro 12",
        image: "https://login.kg/image/cache/catalog/new/Planshety/Apple/iPad%20Pro%202021%20M1/12-500x400.jpg",
        price: 200,
        description: "12,9-дюймовый дисплей, чип M2, идеален для рисования и работы.",
        rating: 5
    },
    {
        name: "Samsung Galaxy Tab S9",
        image: "https://www.myphone.kg/cache/files/25470.jpg_w800_h800_resize.jpg?t=1769987070",
        price: 180,
        description: "11-дюймовый AMOLED, 120 Гц, отличный для мультимедиа.",
        rating: 4
    },
    {
        name: "Sony WH-1000XM5",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbytOHmHiMn-6vV71AtTJkq-j0mSuhPqNflQ&s",
        price: 90,
        description: "Беспроводные наушники с шумоподавлением, до 30 часов работы.",
        rating: 5
    },
    {
        name: "AirPods Pro 3",
        image: "https://asiastore.kg/image/cache/catalog/1newpage/apple/airpods/airpodspro3/airpods-pro-3-hero-select-202509-450x450.jpeg",
        price: 80,
        description: "Беспроводные наушники с активным шумоподавлением и прозрачным режимом.",
        rating: 4
    }
];

const productsContainer = document.querySelector('.products');
const basketContainer = document.querySelector('.basket-items');
const basketTotal = document.querySelector('.total-price');
const buyButton = document.querySelector('.buy-btn');
const basketCount = document.querySelector('.basket-count');
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function isInCart(productName) {
    const cart = getCart();
    return cart.some(item => item.name === productName);
}

function renderProducts() {
    if (!productsContainer) return; 
    productsContainer.innerHTML = '';
    products.forEach((product, index) => {
        const inCart = isInCart(product.name);
        const card = document.createElement('div');
        card.classList.add('product-card');

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h2 class="product-title">${product.name}</h2>
            <p class="product-price">${product.price}$</p>
            <p class="product-description">${product.description}</p>
            <p class="product-rating">Рейтинг: ${product.rating}</p>
            <button class="btn" data-index="${index}">В корзину</button>
        `;

        if (inCart) {
            const btn = card.querySelector('.btn');
            btn.classList.add('added');
            btn.textContent = "Добавлено";
        }

        productsContainer.appendChild(card);
    });
}

function updateTotal() {
    if (!basketTotal) return;

    const cart = getCart();
    let total = 0;
    let amount = 0;

    cart.forEach(product => {
        total += product.price;
        amount++;
    });
    basketCount.textContent = amount;
    basketTotal.textContent = total + "$";
}

function renderCart() {
    if (!basketContainer) return;
    basketContainer.innerHTML = "";
    const cart = getCart();

    cart.forEach((product) => {
        const item = document.createElement('div');
        item.classList.add('basket-item');

        item.innerHTML = `
            <img src="${product.image}" width="50">
            <h3>${product.name}</h3>
            <p>${product.price}$</p>
        `;
        basketContainer.appendChild(item);
    });
    updateTotal();
}


if (productsContainer) {
    renderProducts();

    productsContainer.addEventListener('click', function(e) {
        if (!e.target.classList.contains('btn')) return;

        const index = e.target.dataset.index;
        const product = products[index];

        let cart = getCart();

        if (isInCart(product.name)) {
            cart = cart.filter(item => item.name !== product.name);
        } else {
            cart.push(product);
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        renderProducts();
        renderCart();
    });
}

if (basketContainer) {
    renderCart();
}
if (buyButton) {
    buyButton.addEventListener('click', () => {
        const cart = getCart();

        if (cart.length === 0) {
            alert("Корзина пуста!");
            return;
        }

        localStorage.removeItem("cart");

        renderCart();

        alert("Успешно куплено!");
    });
}