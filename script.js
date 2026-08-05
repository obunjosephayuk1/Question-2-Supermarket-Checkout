const products = ["Rice", "Bread", "Milk", "Sugar", "Eggs"];
const prices = [4500, 1200, 3800, 1700, 3200];

console.log("Products");

let total = 0;

let highestPrice = prices[0];
let lowestPrice = prices[0];

let highestProduct = products[0];
let lowestProduct = products[0];

let above3000 = 0;

for (let i = 0; i < products.length; i++) {

    console.log(products[i] + " - ₦" + prices[i]);

    total += prices[i];

    if (prices[i] > highestPrice) {
        highestPrice = prices[i];
        highestProduct = products[i];
    }

    if (prices[i] < lowestPrice) {
        lowestPrice = prices[i];
        lowestProduct = products[i];
    }

    if (prices[i] > 3000) {
        above3000++;
    }
}

console.log("\nTotal Bill");
console.log("₦" + total);

console.log("\nMost Expensive");
console.log(highestProduct);

console.log("\nCheapest");
console.log(lowestProduct);

console.log("\nProducts Above ₦3000");

for (let i = 0; i < prices.length; i++) {
    if (prices[i] > 3000) {
        console.log(products[i]);
    }
}

console.log("\nProducts Below ₦2000");

for (let i = 0; i < prices.length; i++) {
    if (prices[i] < 2000) {
        console.log(products[i]);
    }
}

console.log("\nProducts costing above ₦3000: " + above3000);
