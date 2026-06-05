const cartItems =
    document.getElementById("cartItems");

const carrinho =
    JSON.parse(localStorage.getItem("carrinho")) || [];

if (carrinho.length === 0) {

    cartItems.innerHTML =
        "<p>Seu carrinho está vazio.</p>";

} else {

    carrinho.forEach(produto => {

        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${produto}</h3>
            </div>
        `;

    }); // fecha o forEach

} // fecha o else

const clearCart =
    document.getElementById("clearCart");

clearCart.addEventListener("click", () => {

    localStorage.removeItem("carrinho");

    location.reload();

});