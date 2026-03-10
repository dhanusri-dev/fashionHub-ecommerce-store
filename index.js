// page navigation navbar
  function navigate(page) {
    window.location.href = page;
}


 
const bar=document.getElementById('bar');
const nav=document.getElementById('navbar');
const close=document.getElementById('close');
if(bar){
  bar.addEventListener('click', ()=>{
    nav.classList.add('active')
  })
}
if(close){
  close.addEventListener('click', ()=>{
   nav.classList.remove('active')
  })
}

// add to cart function


//newsletter email validation
const signupBtn = document.querySelector("#newsletter button");
const emailInput = document.querySelector("#newsletter input");

if (signupBtn) {
    signupBtn.addEventListener("click", function () {
        let email = emailInput.value;

        if (email === "" || !email.includes("@")) {
            alert("Please enter a valid email address");
        } else {
            alert("Thank you for subscribing!");
            emailInput.value = "";
        }
    });
}


  // contact login validation
 document.addEventListener("DOMContentLoaded", function(){

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let subject = document.getElementById("subject").value.trim();
let message = document.getElementById("message").value.trim();

if(name === ""){
alert("Please enter your name");
return;
}

if(email === ""){
alert("Please enter your email");
return;
}

if(!email.includes("@")){
alert("Enter a valid email");
return;
}

if(subject === ""){
alert("Please enter subject");
return;
}

if(message === ""){
alert("Please enter your message");
return;
}

alert("Message sent successfully!");

form.reset();   // ⭐ This clears all input fields

});

});

// cart
// add to cart
function addToCart(name, price){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let existingProduct = cart.find(item => item.name === name);

if(existingProduct){

existingProduct.quantity += 1;

}else{

cart.push({
name:name,
price:price,
quantity:1
});

}

localStorage.setItem("cart",JSON.stringify(cart));

alert(name + " added to cart");

}

// display cart

function displayCart(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let container = document.getElementById("cart-container");

let total = 0;

container.innerHTML = "";

cart.forEach((item,index)=>{

let itemTotal = item.price * item.quantity;

total += itemTotal;

container.innerHTML += `
<div class="cart-item">

<h4>${item.name}</h4>

<p>Price: $${item.price}</p>

<p>Quantity: ${item.quantity}</p>

<p>Total: $${itemTotal}</p>

<button onclick="removeItem(${index})">Remove</button>

</div>
`;

});

document.getElementById("cart-total").innerText = total;

}

// remove item 
function removeItem(index){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cart));

displayCart();

}
// load cart automatically
displayCart();
