// =========================
// USERS
// =========================

var users =
JSON.parse(localStorage.getItem("users")) || [];

// =========================
// SIGNUP
// =========================

function signup(){

    var email =
    document.getElementById("signupEmail").value;

    var username =
    document.getElementById("signupUsername").value;

    var password =
    document.getElementById("signupPassword").value;

    if(
        email === "" ||
        username === "" ||
        password === ""
    ){
        alert("Please fill all fields");
        return;
    }

    for(var i = 0; i < users.length; i++){

        if(users[i].username === username){

            alert("Username already exists");

            return;
        }
    }

    var user = {

        email: email,
        username: username,
        password: password

    };

    users.push(user);

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Account Created Successfully");

    document.getElementById("signupEmail").value = "";
    document.getElementById("signupUsername").value = "";
    document.getElementById("signupPassword").value = "";
}

// =========================
// LOGIN
// =========================

function login(){

    var username =
    document.getElementById("loginUsername").value;

    var password =
    document.getElementById("loginPassword").value;

    var found = false;

    for(var i = 0; i < users.length; i++){

        if(
            users[i].username === username &&
            users[i].password === password
        ){

            found = true;

            localStorage.setItem(
                "currentUser",
                username
            );

            showWebsite();

            break;
        }
    }

    if(found === false){

        alert("Invalid Username Or Password");

    }
}

// =========================
// SHOW WEBSITE
// =========================

function showWebsite(){

    document.getElementById(
        "authSection"
    ).style.display = "none";

    document.getElementById(
        "website"
    ).style.display = "block";

}

    var currentUser =
  localStorage.getItem("currentUser");

  document.getElementById(
    "welcomeUser"
   ).innerText =
  "Welcome, " + currentUser;

// =========================
// AUTO LOGIN
// =========================

var currentUser =
localStorage.getItem("currentUser");

if(currentUser){

    showWebsite();

}

// =========================
// LOGOUT
// =========================

function logout(){

    localStorage.removeItem(
        "currentUser"
    );

    location.reload();

}

// =========================
// CART
// =========================

var cartCount =
parseInt(
localStorage.getItem("cartCount")
) || 0;

var cartDisplay =
document.getElementById("cartCount");

if(cartDisplay){

    cartDisplay.innerText =
    cartCount;

}

var buttons =
document.querySelectorAll(".addCart");

for(var i = 0; i < buttons.length; i++){

    buttons[i].addEventListener(
        "click",
        function(){

            cartCount++;

            localStorage.setItem(
                "cartCount",
                cartCount
            );

            document.getElementById(
                "cartCount"
            ).innerText = cartCount;

            alert(
                "Product Added To Cart"
            );

        }
    );

}

// =========================
// SEARCH
// =========================

var searchBox =
document.querySelector(".search-box");

if(searchBox){

    searchBox.addEventListener(
        "keyup",
        function(){

            var value =
            searchBox.value.toLowerCase();

            var cards =
            document.querySelectorAll(
                ".product-card"
            );

            for(
                var i = 0;
                i < cards.length;
                i++
            ){

                var title =
                cards[i]
                .querySelector("h5")
                .innerText
                .toLowerCase();

                if(
                    title.indexOf(value) > -1
                ){

                    cards[i].parentElement
                    .style.display = "block";

                }
                else{

                    cards[i].parentElement
                    .style.display = "none";

                }

            }

        }
    );

}

var categories =
document.querySelectorAll(".category-box");

for(
    var i = 0;
    i < categories.length;
    i++
){

    categories[i].addEventListener(
        "click",
        function(){

            var name =
            this.querySelector("h4").innerText;

            alert(
                name +
                " category selected"
            );

        }
    );

}

// WISHLIST

var wishlistCount =
parseInt(
localStorage.getItem(
    "wishlistCount"
)
) || 0;

var wishlistDisplay =
document.getElementById(
    "wishlistCount"
);

if(wishlistDisplay){

    wishlistDisplay.innerText =
    wishlistCount;

}

var hearts =
document.querySelectorAll(
    ".wishlist-icon"
);

for(
    var i = 0;
    i < hearts.length;
    i++
){

    hearts[i].addEventListener(
        "click",
        function(){

            if(
                this.classList.contains(
                    "wishlist-active"
                )
            ){

                this.classList.remove(
                    "wishlist-active"
                );

                this.innerHTML = "♡";

                wishlistCount--;

            }
            else{

                this.classList.add(
                    "wishlist-active"
                );

                this.innerHTML = "♥";

                wishlistCount++;

            }

            localStorage.setItem(
                "wishlistCount",
                wishlistCount
            );

            document.getElementById(
                "wishlistCount"
            ).innerText =
            wishlistCount;

        }
    );

}

var cart = JSON.parse(localStorage.getItem("cart")) || [];

// Open / Close Cart
function toggleCart() {
  var sidebar = document.getElementById("cartSidebar");

  if (sidebar.style.right === "0px") {
    sidebar.style.right = "-350px";
    
  } else {
    sidebar.style.right = "0px";
  }

  renderCart();
}

// Add item to cart
function addToCart(name, price, qty = 1) {

  var existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      name: name,
      price: price,
      qty: qty
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Remove item
function changeCartQty(index, value) {

  if (!cart[index].qty) {
    cart[index].qty = 1;
  }

  cart[index].qty += value;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Show cart items
function renderCart() {
var cartItems = document.getElementById("cartItems");
var total = 0;

cartItems.innerHTML = "";
cart.forEach(function(item, index) {

    var qty = item.qty || 1;
    var itemTotal = item.price * qty;

    total += itemTotal;

    cartItems.innerHTML += `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">

        <div>
          <b>${item.name}</b><br>
          Rs ${item.price} × ${qty}
        </div>

        <div>

          <button class="btn btn-sm btn-secondary"
          onclick="changeCartQty(${index}, -1)">
          -
          </button>

          <span class="mx-2">${qty}</span>

          <button class="btn btn-sm btn-secondary"
          onclick="changeCartQty(${index}, 1)">
          +
          </button>

          <button class="btn btn-sm btn-danger"
          onclick="removeItem(${index})">
          X
          </button>

        </div>

      </div>
    `;
  });

  document.getElementById("cartTotal").innerText = total;
}

var selectedProduct = {};

function openModal(name, price, image, desc) {
  selectedProduct = { name, price };

  document.getElementById("modalTitle").innerText = name;
  document.getElementById("modalPrice").innerText = "Rs " + price;
  document.getElementById("modalImage").src = image;
  document.getElementById("modalDesc").innerText = desc;

  var modal = new bootstrap.Modal(document.getElementById("productModal"));
  modal.show();
}

// Add to cart from modal
document.getElementById("modalAddBtn").addEventListener("click", function () {
  addToCart(selectedProduct.name, selectedProduct.price);
});

var selectedProduct = {
  name: "",
  price: 0,
  qty: 1
};

// Open modal
function openModal(name, price, image, desc) {
  selectedProduct = {
    name: name,
    price: price,
    qty: 1
  };

  document.getElementById("modalTitle").innerText = name;
  document.getElementById("modalPrice").innerText = "Rs " + price;
  document.getElementById("modalImage").src = image;
  document.getElementById("modalDesc").innerText = desc;
  document.getElementById("modalQty").value = 1;

  var modal = new bootstrap.Modal(document.getElementById("productModal"));
  modal.show();
}

// Change quantity
function changeQty(val) {
  selectedProduct.qty += val;

  if (selectedProduct.qty < 1) {
    selectedProduct.qty = 1;
  }

  document.getElementById("modalQty").value = selectedProduct.qty;
}

// Add to cart with quantity
document.getElementById("modalAddBtn").addEventListener("click", function () {

  for (var i = 0; i < selectedProduct.qty; i++) {
    cart.push({
      name: selectedProduct.name,
      price: selectedProduct.price
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();

  var modal = bootstrap.Modal.getInstance(document.getElementById("productModal"));
  modal.hide();
});

function openCheckout() {

  document.getElementById("checkoutTotal").innerText =
    document.getElementById("cartTotal").innerText;

  var checkoutModal = new bootstrap.Modal(
    document.getElementById("checkoutModal")
  );

  checkoutModal.show();
}

function placeOrder() {

  var name =
    document.getElementById("customerName").value;

  var phone =
    document.getElementById("customerPhone").value;

  var email =
    document.getElementById("customerEmail").value;

  if (
    name === "" ||
    phone === "" ||
    email === ""
  ) {
    alert("Please fill all fields");
    return;
  }

  alert(
    "Order Placed Successfully!"
  );

  cart = [];

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  renderCart();

  document.getElementById("customerName").value = "";
  document.getElementById("customerPhone").value = "";
  document.getElementById("customerEmail").value = "";
}

function searchProducts() {

  var input =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

  var cards =
    document.querySelectorAll(".product-card");

  cards.forEach(function(card) {

    var productName =
      card.querySelector(".product-name")
      .innerText
      .toLowerCase();

    if (productName.includes(input)) {

      card.style.display = "block";

    } else {

      card.style.display = "none";

    }

  });

}

var wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

function addToWishlist(name, price) {

  var exists = wishlist.find(
    item => item.name === name
  );

  if (exists) {
    alert("Already in wishlist");
    return;
  }

  wishlist.push({
    name: name,
    price: price
  });

  localStorage.setItem(
    "wishlist",
    JSON.stringify(wishlist)
  );

  updateWishlistCount();
}

function updateWishlistCount() {

  document.getElementById(
    "wishlistCount"
  ).innerText = wishlist.length;

}

function openWishlist() {

  var container =
    document.getElementById(
      "wishlistItems"
    );

  container.innerHTML = "";

  wishlist.forEach(function(item, index){

    container.innerHTML += `

      <div class="d-flex justify-content-between mb-3">

        <div>

          <b>${item.name}</b>

          <br>

          Rs ${item.price}

        </div>

        <button
          class="btn btn-danger btn-sm"
          onclick="removeWishlist(${index})">

          X

        </button>

      </div>

    `;
  });

  var modal = new bootstrap.Modal(
    document.getElementById(
      "wishlistModal"
    )
  );

  modal.show();
}

function removeWishlist(index) {

  wishlist.splice(index, 1);

  localStorage.setItem(
    "wishlist",
    JSON.stringify(wishlist)
  );

  updateWishlistCount();

  openWishlist();
}

updateWishlistCount();