import fs from "fs";

const merchants = ["TechCorp","Amazon","Apple","Flipkart","Google"];
const categories = ["Food","Shopping","Travel","Bills"];
const statuses = ["Completed","Pending","Failed"];

const data = [];

for(let i=0;i<1000000;i++){

  data.push({
    id:i,
    date:new Date().toISOString(),
    merchant:merchants[Math.floor(Math.random()*merchants.length)],
    category:categories[Math.floor(Math.random()*categories.length)],
    amount:Number((Math.random()*1000).toFixed(2)),
    status:statuses[Math.floor(Math.random()*statuses.length)],
    description:"Transaction "+i
  });

}

fs.writeFileSync("./public/transactions.json", JSON.stringify(data,null,2));

console.log("1,000,000 rows generated successfully");