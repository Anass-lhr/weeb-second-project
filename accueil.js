// Tableau qui stocke les produits dans le panier
let cart = [];

function toggleCart() {
    const cartBar = document.getElementById('cartBar');
    cartBar.classList.toggle('active');
    const button = document.querySelector('.toggle-cart');
}

// Fonction qui ajoute un produit au panier
function addToCart(title, price, image) {
    // Vérifie si le produit existe déjà dans le panier
    const existingItem   = cart.find(item => item.title === title);
    
    if (existingItem) {
        // Si le produit existe déjà, on incrémente la quantité
        existingItem.quantity++;
    } else {
        // Si le produit n'existe pas, on l'ajoute au panier avec une quantité de 1
        cart.push({
            title,
            price,
            image,
            quantity: 1
        });
    }
    
    // Met à jour l'affichage du panier
    updateCartDisplay();
}

// Fonction qui supprime un produit du panier
function removeFromCart(title) {
    cart = cart.filter(item => item.title !== title);
    updateCartDisplay();
}

// Fonction pour mettre à jour la quantité d'un produit

function updateQuantity(title, delta) {
    const item = cart.find(item => item.title === title);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(title);
        }
    }
    updateCartDisplay();
}

// Fonction qui met à jour l'affichage du panier
function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    // Réinitialise le contenu du panier
    cartItems.innerHTML = '';
    let total = 0;
    let count = 0;
    
    // Parcourt chaque produit dans le panier
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        count += item.quantity;
        
        // Ajoute le produit au panier
        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-details">
                    <h4>${item.title}</h4>
                    <p>$${item.price} x ${item.quantity}</p>
                    <div class="quantity-controls">
                        <button onclick="updateQuantity('${item.title}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity('${item.title}', 1)">+</button>
                        <button onclick="removeFromCart('${item.title}')">Remove</button>
                    </div>
                </div>
            </div>
        `;
    });
    
    cartCount.textContent = count;
    cartTotal.textContent = total.toFixed(2);
}
