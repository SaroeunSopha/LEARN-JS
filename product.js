let id = 1;
let name = "Coca";
let brand = 'coca-cola';
let category = 'drinks';
let price = 2.5;
let quantity = 10;
let totalPrice;
let payment;
let discount;

if(totalPrice >= 20 && totalPrice < 50){
    discount = 5;
} else if(totalPrice >= 50 && totalPrice < 100){    
    discount = 10;
} else {
    discount = 15;
}

totalPrice = price * quantity;
payment = totalPrice - (totalPrice * discount / 100);

console.log("ID: " + id);
console.log("Name: " + name);
console.log("Brand: " + brand);
console.log("Category: " + category);
console.log("Price: " + price);
console.log("Quantity: " + quantity);
console.log("Total Price: " + totalPrice);
console.log("Discount: " + discount);
console.log("Payment: " + payment);
