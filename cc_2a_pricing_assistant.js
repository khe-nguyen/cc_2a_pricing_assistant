// Coding Challenge 2a: Pricing Assistant

// Step 1: Create and Initialize Variables
const productName = "Toyota RAV4 Car";
const costPerUnit = 40000;
const basePrice = 50000;
const discountRate = 0.05; //(5% discount)
const salesTaxRate = 0.08; //(8% sales tax)
const fixedMonthlyCosts = 60000; //(rent, utilities, etc.)

// Step 2: Calculate Pricing & Profit Metrics
let discountedPrice = basePrice * (1 - discountRate);
let finalPriceWithTax = discountedPrice * (1 + salesTaxRate);
let profitPerUnit = finalPriceWithTax - costPerUnit;
let breakEvenUnits = Math.ceil(fixedMonthlyCosts / profitPerUnit);
let isProfitablePerUnit = profitPerUnit > 0;

// Step 3:  Print to Console
console.log(`
PRODUCT REPORT
==============
Product Name           : ${productName}
Discounted Price       : $${discountedPrice.toFixed(2)}
Final Price with Tax   : $${finalPriceWithTax.toFixed(2)}
Profit per Unit        : $${profitPerUnit.toFixed(2)}
Break-even Units       : ${breakEvenUnits}
Profitable per Unit?   : ${isProfitablePerUnit}
--------------
`);

console.log("JS file loaded successfully!");
