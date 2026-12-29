//1.  Ternary Operator
let score = 50;
let result = (score <= 50 ? "Successful" : "Failed");

console.log(result);


// 2. toUpperCase and toLowerCase
let js = "JavaScript";

let upper = js.toUpperCase();
console.log(upper);

let lower = js.toLowerCase();
console.log(lower);


// 3.subString()
let subSt = "JavaScript";

let result_subSt = subSt.substring(0, 4);
console.log(result_subSt);


// 4. includes() 
let include = "I learn JavaScript";

let result_include = include.includes("JavaScript");
console.log(result_include);


// 5. slice()
let sliceData = "JavaScript";

let slice_result = sliceData.slice(6);
console.log(slice_result);


// 6. split and join
let provinces = "Kabul, Fizabad, Herat";

let conv_array = provinces.split(",");
console.log(conv_array);

// join()
let conv_again = conv_array.join(" - ");
console.log(conv_again);