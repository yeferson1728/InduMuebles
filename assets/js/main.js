// Funcionalidad principal del sitio
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar componentes
    initializeCart();
    loadTestimonials();
});

// Inicializar carrito de compras
function initializeCart() {
    // Recuperar carrito del localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    updateCartCount(cart.length);
}

// Actualizar contador del carrito
function updateCartCount(count) {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = count;
    }
}

// Cargar testimonios
function loadTestimonials() {
    const testimonials = [
        {
            text: "Los muebles metálicos que compré para mi oficina son de excelente calidad. Resistentes y con un diseño moderno que ha transformado mi espacio de trabajo.",
            author: "Carlos Rodríguez, Empresario"
        },
        {
            text: "Increíble servicio y productos de primera. Los estantes industriales que adquirí son exactamente lo que necesitaba para mi taller.",
            author: "María González, Diseñadora"
        },
        {
            text: "La mesa de centro que compré es hermosa y muy resistente. El acabado es perfecto y combina muy bien con mi decoración.",
            author: "Juan Pérez, Arquitecto"
        }
    ];

    const container = document.getElementById('testimonials-container');
    if (container) {
        testimonials.forEach(testimonial => {
            const card = document.createElement('div');
            card.className = 'testimonial-card';
            card.innerHTML = `
                <p class="testimonial-text">${testimonial.text}</p>
                <p class="testimonial-author">${testimonial.author}</p>
            `;
            container.appendChild(card);
        });
    }
}

// Función para mostrar mensajes de alerta personalizados
function showMessage(message, type = 'info') {
    const messageContainer = document.createElement('div');
    messageContainer.className = `message message-${type}`;
    messageContainer.textContent = message;
    
    document.body.appendChild(messageContainer);
    
    // Mostrar el mensaje
    setTimeout(() => {
        messageContainer.classList.add('show');
    }, 10);
    
    // Ocultar y eliminar después de 3 segundos
    setTimeout(() => {
        messageContainer.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(messageContainer);
        }, 300);
    }, 3000);
}