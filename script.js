// Load saved produce from browser storage
let produce = JSON.parse(localStorage.getItem("produce")) || [];

// Get HTML elements
const form = document.getElementById("produceForm");
const list = document.getElementById("produceList");

// Show produce when page loads
window.onload = function(){
displayProduce();
};


// FARMER ADD PRODUCE

form.addEventListener("submit", function(e){

e.preventDefault();

let product = document.getElementById("product").value;
let quantity = document.getElementById("quantity").value;
let price = document.getElementById("price").value;
let date = document.getElementById("date").value;

let item = {
product,
quantity,
price,
date
};

produce.push(item);

// Save to browser storage
localStorage.setItem("produce", JSON.stringify(produce));

displayProduce();

form.reset();

});


// DISPLAY PRODUCE

function displayProduce(){

list.innerHTML = "";

produce.forEach((item,index)=>{

let card = document.createElement("div");

card.className = "card";

card.innerHTML = `
<h3>${item.product}</h3>
<p><b>Quantity:</b> ${item.quantity} kg</p>
<p><b>Price:</b> ₹${item.price} / kg</p>
<p><b>Harvest Date:</b> ${item.date}</p>

<button onclick="orderProduct(${index})">Order</button>
<button onclick="removeProduct(${index})">Remove</button>
`;

list.appendChild(card);

});

}


// ORDER PRODUCT

function orderProduct(index){

let item = produce[index];

let total = item.quantity * item.price;

alert(
"Order Placed Successfully!\n\n" +
"Product: " + item.product +
"\nQuantity: " + item.quantity + " kg" +
"\nPrice: ₹" + item.price +
"\nTotal: ₹" + total
);

generateInvoice(item,total);

}


// INVOICE GENERATION

function generateInvoice(item,total){

let invoice = `
-------- FarmLink Invoice --------

Product: ${item.product}
Quantity: ${item.quantity} kg
Price per kg: ₹${item.price}

Total Amount: ₹${total}

Thank you for using FarmLink!
`;

console.log(invoice);

}


// REMOVE PRODUCT

function removeProduct(index){

produce.splice(index,1);

localStorage.setItem("produce", JSON.stringify(produce));

displayProduce();

}


// TRANSPORT REQUEST

const transportForm = document.getElementById("transportForm");

transportForm.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("farmerName").value;
let pickup = document.getElementById("pickup").value;
let delivery = document.getElementById("delivery").value;

document.getElementById("transportMsg").innerText =
"🚚 Transport scheduled for " + name +
" from " + pickup +
" to " + delivery +
". Our logistics partner will contact you shortly.";

transportForm.reset();

});