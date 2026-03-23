//ex2.conditionals.js
let buyerName = "Patrick"
let amountDue = "15000"
let itemName  = "nails" 
if (
  buyerName.length >= 2 && 
  amountDue >=10000 &&
  itemName && itemName.length > 0
) {
  console.log("valid credit sale record");
} else {
  console.log("invalid record");  
}   