// Q1 if and else statement
let sName = "Parwiz";
age = 20;

if(age >= 18 || sName == "Parwiz"){
    console.log("You can gave license.")
}else{
    console.log("You con't gave license")
}



// Q2. if and else if statements
let units = 102;
if(units <= 100){
    console.log("Low used");
}else if(units >= 101){
    console.log("Normal used");
}else if(units >= 201){
    console.log("High used")
}else if(units > 300){
    console.log("Very high used")
}else{
    console.log("You don't enter your input")
}




// Q3. Switch statement
let packageCode = 2;
switch(packageCode){
    case 1:
        console.log("1. Starter Package: $5");
        break;
    case 2:
        console.log("2. Standard Package: $10");
        break;
    case 3:
        console.log("3. Special Package: $20");
        break;
    case 4:
        console.log("4. Unlimited Package: $30");
        break

    default:
        console.log("Invalid Input")
} 




// Q4. Withdrawing many
let balance = 2000;
let withdrawalAmount = 1200;
if(withdrawalAmount <= 0){
    console.log("Invalid amount");
}else if(withdrawalAmount > balance){
    console.log("Insufficient founds");
}else{
    console.log("Successful withdrawal!");
}



// Q5. 
let score = 70;
let familyIncome = 100;
let attendance = 80;

if(score >= 85 || attendance >= 90 || familyIncome == 200){
    console.log("You are eligible")
}else{
    console.log("You aren't eligible")
}



// Q6 
let temperature = 10;

temperature > 30 ? console.log("The weather is warm") : console.log("The weather is cold");



// Q7
let myName = "Parwiz";
let age_two = 60;

if(age_two < 5){
    console.log("Free transport");

}else if(age_two <= 18){
    console.log("Student transport");

}else if(age_two <= 59){
    console.log("Standard transport");

}else if(age_two >= 60){
    console.log("Discount for Senior");

}else{
    console.log("Input invalid")
}


myName = "Parwiz" ? console.log("Free for you") : console.log("No discount");

