

document.addEventListener('DOMContentLoaded', function() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const isActive = question.classList.contains('active');
            
          
            faqQuestions.forEach(q => {
                q.classList.remove('active');
                q.nextElementSibling.classList.remove('active');
            });
            
          
            if (!isActive) {
                question.classList.add('active');
                question.nextElementSibling.classList.add('active');
            }
        });
    });
});


const itemPrices = {
    1: 34.95,  
    2: 39.95, 
    3: 21.95  
};

function updateQuantity(itemId, change) {
    const qtyInput = document.getElementById(`qty-${itemId}`);
    let currentQty = parseInt(qtyInput.value);
    let newQty = currentQty + change;
    
    if (newQty < 1) newQty = 1;
    
    qtyInput.value = newQty;
    
  
    const itemTotal = (itemPrices[itemId] * newQty).toFixed(2);
    document.getElementById(`total-${itemId}`).textContent = `€${itemTotal.replace('.', ',')}`;
    

    updateCartTotals();
}

function removeItem(itemId) {
    if (confirm('Weet je zeker dat je dit product wilt verwijderen?')) {
        const cartItem = event.target.closest('.cart-item');
        cartItem.style.opacity = '0';
        cartItem.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            cartItem.remove();
            updateCartTotals();
            updateCartCount();
        }, 300);
    }
}

function updateCartTotals() {
    let subtotal = 0;
    

    for (let itemId in itemPrices) {
        const qtyInput = document.getElementById(`qty-${itemId}`);
        if (qtyInput) {
            const qty = parseInt(qtyInput.value);
            subtotal += itemPrices[itemId] * qty;
        }
    }
    

    const shipping = subtotal >= 150 ? 0 : 4.95;
    const total = subtotal + shipping;
    

    document.getElementById('subtotal').textContent = `€${subtotal.toFixed(2).replace('.', ',')}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'GRATIS' : `€${shipping.toFixed(2).replace('.', ',')}`;
    document.getElementById('grand-total').textContent = `€${total.toFixed(2).replace('.', ',')}`;
}

function updateCartCount() {
    const cartItems = document.querySelectorAll('.cart-item');
    const count = cartItems.length;
    

    const headerText = document.querySelector('.page-header p');
    if (headerText) {
        headerText.textContent = count === 0 ? 'Je winkelwagen is leeg' : 
                                 count === 1 ? 'Je hebt 1 product in je winkelwagen' :
                                 `Je hebt ${count} producten in je winkelwagen`;
    }
    
 
    if (count === 0) {
        const cartContent = document.querySelector('.cart-content .container');
        cartContent.innerHTML = `
            <div style="text-align: center; padding: 80px 20px;">
                <h2 style="font-size: 2rem; color: #2c2c2c; margin-bottom: 20px;">Je winkelwagen is leeg</h2>
                <p style="font-size: 1.1rem; color: #666; margin-bottom: 30px;">Voeg producten toe om te beginnen met shoppen!</p>
                <a href="webshop.html" class="btn btn-primary">Bekijk Webshop</a>
            </div>
        `;
    }
}