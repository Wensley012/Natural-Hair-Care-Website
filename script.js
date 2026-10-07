


// ======================
// PANIER
// ======================

let cart = [];

const buttons =
document.querySelectorAll('.add-to-cart');

const cartItems =
document.getElementById('cartItems');

const cartTotal =
document.getElementById('cartTotal');

const cartCount =
document.getElementById('cartCount');

buttons.forEach(button => {

    button.addEventListener('click', () => {

        const name =
        button.dataset.name;

        const price =
        parseFloat(button.dataset.price);

        cart.push({
            name,
            price
        });

        updateCart();

    });

});

function updateCart(){

    cartItems.innerHTML = '';

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        const li =
        document.createElement('li');

        li.className =
        'list-group-item d-flex justify-content-between align-items-center';

        li.innerHTML = `

            <div>
                ${item.name} - $${item.price}
            </div>

            <button class="btn btn-danger btn-sm"
                    onclick="removeItem(${index})">

                X

            </button>

        `;

        cartItems.appendChild(li);

    });

    cartTotal.textContent = total;

    cartCount.textContent = cart.length;

}

function removeItem(index){

    cart.splice(index, 1);

    updateCart();

}

// ======================
// FORMULAIRE
// ======================

const form =
document.getElementById('contactForm');

form.addEventListener('submit', function(e){

    e.preventDefault();

    alert('Message envoyé avec succès ✅');

    form.reset();

});

