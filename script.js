let cartCount = 0;
let cartTotal = 0;

const buttons = document.querySelectorAll(".add-btn");
const count = document.getElementById("cartCount");
const total = document.getElementById("cartTotal");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const price = Number(button.dataset.price);

        cartCount++;
        cartTotal += price;

        count.textContent = cartCount;
        total.textContent = cartTotal;

        button.textContent = "✓ Added";

        setTimeout(() => {
            button.textContent = "Add to Cart";
        }, 1000);
    });

});