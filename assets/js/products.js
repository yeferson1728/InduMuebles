// Datos de productos
const products = [
    {
        id: 1,
        name: "Silla de Oficina",
        price: 120.99,
        category: "oficina",
        image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=400&q=80",
        description: "Silla ergonómica para oficina con soporte lumbar.",
        featured: true
    },
    {
        id: 2,
        name: "Sofá Moderno",
        price: 350.00,
        category: "sala",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
        description: "Sofá de tres puestos con diseño contemporáneo.",
        featured: true
    },
    {
        id: 3,
        name: "Mesa de Cocina",
        price: 210.50,
        category: "cocina",
        image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
        description: "Mesa metálica para cocina, resistente y elegante.",
        featured: true
    },
    {
        id: 4,
        name: "Banco Exterior",
        price: 89.99,
        category: "exterior",
        image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
        description: "Banco para exteriores, ideal para jardín o terraza.",
        featured: true
    }
];

// Cargar productos destacados en la página principal
document.addEventListener('DOMContentLoaded', function() {
    loadFeaturedProducts();
});

function loadFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;
    
    const featuredProducts = products.filter(product => product.featured);
    
    featuredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image" style="background-image: url('${product.image}')"></div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <div class="product-actions">
                    <a href="pages/producto.html?id=${product.id}" class="btn btn-secondary">Ver Detalles</a>
                    <button class="btn btn-primary add-to-cart" data-id="${product.id}">Añadir al Carrito</button>
                </div>
            </div>
        `;
        container.appendChild(productCard);
    });
    
    // Agregar event listeners para los botones de añadir al carrito
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Función para añadir productos al carrito
function addToCart(productId) {
    // Obtener el carrito actual del localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Buscar el producto por ID
    const product = products.find(p => p.id === productId);
    
    if (product) {
        // Verificar si el producto ya está en el carrito
        const existingProductIndex = cart.findIndex(item => item.id === productId);
        
        if (existingProductIndex >= 0) {
            // Incrementar cantidad si ya existe
            cart[existingProductIndex].quantity += 1;
        } else {
            // Agregar nuevo producto al carrito
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        
        // Guardar carrito actualizado en localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Actualizar contador del carrito
        updateCartCount(cart.reduce((total, item) => total + item.quantity, 0));
        
        // Mostrar mensaje de confirmación
        showMessage(`${product.name} añadido al carrito`, 'success');
    }
}

// Función para obtener todos los productos
function getAllProducts() {
    return products;
}

// Función para obtener un producto por ID
function getProductById(id) {
    return products.find(product => product.id === id);
}

// Función para obtener productos por categoría
function getProductsByCategory(category) {
    return products.filter(product => product.category === category);
}