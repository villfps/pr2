let x = 10;
let y = 5;

console.log("Given: x = " + x + ", y = " + y);
console.log("Sum: " + (x + y));
console.log("Difference: " + (x - y));
console.log("Product: " + (x * y));
console.log("Quotient: " + (x / y));

let outputDiv = document.getElementById("output");
outputDiv.innerHTML += "<b>Given:</b> x = " + x + ", y = " + y + "<br><br>";
outputDiv.innerHTML += "Sum: " + (x + y) + "<br>";
outputDiv.innerHTML += "Difference: " + (x - y) + "<br>";
outputDiv.innerHTML += "Product: " + (x * y) + "<br>";
outputDiv.innerHTML += "Quotient: " + (x / y) + "<br>";
