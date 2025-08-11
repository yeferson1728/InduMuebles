// ... existing code ...
document.addEventListener('DOMContentLoaded', function() {
    const cartPanel = document.getElementById('cart-panel');
    const cartOverlay = document.getElementById('cart-overlay');
    const openCartBtn = document.querySelector('.btn-cart');
    const closeCartBtn = document.getElementById('close-cart');

    openCartBtn.addEventListener('click', function(e) {
        e.preventDefault();
        cartPanel.classList.add('open');
        cartOverlay.classList.add('active');
        renderCartPanel();
    });
    closeCartBtn.addEventListener('click', function() {
        cartPanel.classList.remove('open');
        cartOverlay.classList.remove('active');
    });
    cartOverlay.addEventListener('click', function() {
        cartPanel.classList.remove('open');
        cartOverlay.classList.remove('active');
    });
});

function renderCartPanel() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const content = document.getElementById('cart-panel-content');
    if (cart.length === 0) {
        content.innerHTML = '<p>El carrito está vacío.</p>';
        return;
    }
    let html = '<ul class="cart-list">';
    let total = 0;
    cart.forEach(item => {
        html += `<li class="cart-item">
            <span>${item.name}</span>
            <span>Cantidad: ${item.quantity}</span>
            <span>$${item.price * item.quantity}</span>
        </li>`;
        total += item.price * item.quantity;
    });
    html += '</ul>';
    html += `<div class="cart-total"><strong>Total:</strong> $${total}</div>`;
    content.innerHTML = html;
}
// ... existing code ...