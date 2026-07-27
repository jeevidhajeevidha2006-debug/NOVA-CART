// Nova Cart JavaScript

let cartCount = 0;

// Add to Cart
function addCart() {
    cartCount++;
    document.getElementById("cart-count").innerText = cartCount;

    alert("✅ Product added to cart successfully!");
}

// Shop Now Button
const shopBtn = document.querySelector(".hero button");

if (shopBtn) {
    shopBtn.addEventListener("click", () => {
        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });
    });
}

// Search Products
const searchBox = document.querySelector(".icons input");

if (searchBox) {
    searchBox.addEventListener("keyup", function () {

        let value = this.value.toLowerCase();

        let products = document.querySelectorAll(".product");

        products.forEach(product => {

            let name = product.querySelector("h3").innerText.toLowerCase();

            if (name.includes(value)) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }

        });

    });
}

// Newsletter Subscribe
const subscribeBtn = document.querySelector(".newsletter button");

if (subscribeBtn) {

    subscribeBtn.addEventListener("click", () => {

        const email = document.querySelector(".newsletter input").value;

        if (email === "") {
            alert("Please enter your email.");
        } else {
            alert("🎉 Thank you for subscribing to Nova Cart!");
            document.querySelector(".newsletter input").value = "";
        }

    });

}

// Offer Button
const offerBtn = document.querySelector(".offer-box button");

if (offerBtn) {

    offerBtn.addEventListener("click", () => {

        alert("🎁 Congratulations! Your 50% OFF offer has been activated.");

    });

}

// Category Click
document.querySelectorAll(".category").forEach(category => {

    category.addEventListener("click", () => {

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });

    });

});

// Footer Social Icons
document.querySelectorAll(".social i").forEach(icon => {

    icon.addEventListener("click", () => {

        alert("Social media page coming soon!");

    });

});

// Welcome Message
window.onload = function () {

    console.log("Welcome to Nova Cart!");

};
