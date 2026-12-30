//
// let grade = "C";
// let score = 89;

// if (score>=90) {
//     grade="group A";
// } else if(score >= 75){
//     grade="group B";
// }

// console.log("your grade is: ", grade);                                 
// let feedback;

// switch (grade) {
//     case "A":
//         feedback = "Excellent";
//         break;
//     case "B":
//         feedback="good";
//         break;

//     default:
//         console.log("faild");
// }
// console.log(feedback);

//ex: one

let name = "ali";
let age = 17;

if (age >= 18) {
    console.log(name, ":  You are eligible for license.");
}else{
    console.log(name, ": you are not eligible for license.");
}

//ex two

let unit = 301;
let message = "";
if (unit > 0 && unit <= 100) {
    message = "low cost";
}else if (unit > 100 && unit <= 200) {
    message = "normal cost";
}else if (unit > 200 && unit <=300) {
    message = "high cost";
}else if (unit > 300) {
    message = "vert high cost";
}
console.log(message);

//ex three
let packageCode = 5;
let reply = "";
switch (packageCode) {
    case 1:
        reply = " your package is normal and the price is 5$ per month";
        break;

    case 2:
    reply = " your package is standard and the price is 10$ per month";
    break;

    case 3:
    reply = " your package is special and the price is 20$ per month";
    break;

    case 4:
    reply = " your package is unlimited and the price is 30$ per month";
    break;

    default:
        reply = "not a available package";
}
console.log(reply);

//ex 4
console.log("....................................")
let attendance = 90;
let score = 85;
let familyIncome = 0;

if (score >= 85 && attendance >= 90 && familyIncome< 200) {
    console.log("You are qualified for this project");   
}else{
    console.log("you are not qualified for this project");
}

// ex 5
let temperature = 12;
let weather = (temperature > 30) ? "the weather is hot" : "the weather is cool";
console.log(weather);

//ex 6
let passengerName = "Ahmad";
let passengerAge = 22;
let transportType = "";

if (passengerAge < 5) {
    transportType = "Free Transportation";
}else if (passengerAge >= 5 && passengerAge < 17) {
    transportType = "Student Transportation";
}else if (passengerAge >= 18 && passengerAge < 60) {
    transportType = "Normal Transportation";
}else{
    transportType = "old discount";
}
console.log(passengerName,": ",  transportType);

