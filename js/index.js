//  eg 1 :
// var num= +window.prompt("enter your num");
// console.log(num);

// eg 2 :
// var num = +window.prompt("enter your num");
// if(num%3==0 && num%4==0){
//     console.log("yes");
// }else{
//     console.log("No");
// }



// eg 3 :
// var num1= +window.prompt("enter your first number");
// var num2= +window.prompt("enter your second number");
// if(num1 > num2){
//     console.log(num1);
// }else if(num2 >num1){
//     console.log(num2);
// }else{
//     console.log("try again");
// }



// eg 4 :
// var num = +window.prompt("enter your number");
// if (num > 0) {
//     console.log("positive");
// } else if (num < 0) {
//     console.log("negative");
// } else {
//     console.log("zero");
// }



// eg 5 :
// var num1 = +window.prompt("Enter your first number:");
// var num2 = +window.prompt("Enter your second number:");
// var num3 = +window.prompt("Enter your third number:");

// var max, min;
// if (num1 >= num2 && num1 >= num3) {
//     max = num1;
// } else if (num2 >= num1 && num2 >= num3) {
//     max = num2;
// } else {
//     max = num3;
// }

// if (num1 <= num2 && num1 <= num3) {
//     min = num1;
// } else if (num2 <= num1 && num2 <= num3) {
//     min = num2;
// } else {
//     min = num3;
// }
// console.log("The maximum number is:", max);
// console.log("The minimum number is:", min);



// eg 6 :
// var num = +window.prompt("enter num");
// if (num %2==0){
//     console.log("even");
// }else {
//     console.log("odd")
// }



// eg 7 :
// var x =window.prompt("enter yor character");
// switch(x){
//     case 'a':
//     case 'e':
//     case 'i':
//     case 'u':
//     case 'o':
//         console.log("vowel");
//         break;
//     default:
//         console.log("consonant");
// }



// eg 8 :
// var num = +window.prompt("enter your number");
// for( i=1 ; i <= num ; i++ ){
//     console.log(i);
// }



// eg 9 :
// var num = +window.prompt("enter your number");
// for (i=2 ; i<=12 ;i++){
//     console.log(num*i);
// }



// eg 10 :
// var num = +window.prompt("enter your number");
//     for (i=2 ; i<=num ;i+=2){
//         console.log(i);
// }



// eg 11 :
// var x = +window.prompt("enter your first number");
// var y = +window.prompt("enter your second number");
// console.log(x**y);



// eg 12 :
// var sub1 = +window.prompt("Enter marks of subject 1:");
// var sub2 = +window.prompt("Enter marks of subject 2:");
// var sub3 = +window.prompt("Enter marks of subject 3:");
// var sub4 = +window.prompt("Enter marks of subject 4:");
// var sub5 = +window.prompt("Enter marks of subject 5:");

// var total= sub1 +sub2 +sub3 +sub4 +sub5;
// var average = total / 5;
// var percentage = (total/500)*100;

// console.log("Total Marks = " + total);
// console.log("Average Marks = " + average);
// console.log("Percentage = " + percentage + "%");



// eg 13 :
// var month = +window.prompt("enter number of month");
// switch(month){
//     case 1:
//         console.log("Days in month is : 31");
//         break;
//     case 2:
//         console.log("Days in month is : 28");
//         break;
//     case 3:
//         console.log("Days in month is : 31");
//         break;
//     case 4:
//         console.log("Days in month is : 30");
//         break;
//     case 5:
//         console.log("Days in month is : 31");
//         break;
//     case 6:
//         console.log("Days in month is : 30");
//         break;
//     case 7:
//         console.log("Days in month is : 31");
//         break;
//     case 8:
//         console.log("Days in month is : 31");
//         break;
//     case 9:
//         console.log("Days in month is : 30");
//         break;
//     case 10:
//         console.log("Days in month is : 31");
//         break;
//     case 11:
//         console.log("Days in month is : 30");
//         break;
//     case 12:
//         console.log("Days in month is : 31");
//         break;
//     default:
//         console.log("invalid");
// }



// eg 14 :
// var physics   = +window.prompt("Enter marks of Physics:");
// var chemistry = +window.prompt("Enter marks of Chemistry:");
// var biology   = +window.prompt("Enter marks of Biology:");
// var maths     = +window.prompt("Enter marks of Mathematics:");
// var computer  = +window.prompt("Enter marks of Computer:");

// var total = physics + chemistry + biology + maths + computer;
// var percentage = (total / 500) * 100;

// var grade;

// if (percentage >= 90) {
//     grade = "A";
// } else if (percentage >= 80) {
//     grade = "B";
// } else if (percentage >= 70) {
//     grade = "C";
// } else if (percentage >= 60) {
//     grade = "D";
// } else if (percentage >= 40) {
//     grade = "E";
// } else {
//     grade = "F";
// }
// console.log("Percentage = " + percentage + "%");
// console.log("Grade = " + grade);



// eg 15 :
    //in eg 13


// eg 16 : 
    //in eg 7



// eg 17 :
// var num1 = +window.prompt("enter your first number");
// var num2 = +window.prompt("enter your second number");
// switch(true){
//     case num1 > num2:
//         console.log(num1);
//         break;
//     case num2 > num1:
//         console.log(num2);
//         break;
//     default:
//         console.log("invalid");
// }



// eg 18 :
// var num = +window.prompt("Enter a number:");
// switch (num % 2) {
//     case 0:
//         console.log(num + " is Even");
//         break;
//     case 1:
//     case -1: 
//         console.log(num + " is Odd");
//         break;
//     default:
//         console.log("Invalid input");
// }



// eg 19 :
// var num = +window.prompt("Enter a number:");

// switch (true) {
//     case (num > 0):
//         console.log(num + " is Positive");
//         break;
//     case (num < 0):
//         console.log(num + " is Negative");
//         break;
//     default:
//         console.log("The number is Zero");
// }




// eg 20 :
// Take two numbers as input
// var num1 = +window.prompt("Enter first number:");
// var num2 = +window.prompt("Enter second number:");
// var operator = window.prompt("Enter operator (+, -, *, /):");

// var result;

// switch (operator) {
//     case "+":
//         result = num1 + num2;
//         console.log(num1 + " + " + num2 + " = " + result);
//         break;

//     case "-":
//         result = num1 - num2;
//         console.log(num1 + " - " + num2 + " = " + result);
//         break;

//     case "*":
//         result = num1 * num2;
//         console.log(num1 + " * " + num2 + " = " + result);
//         break;

//     case "/":
//         if (num2 !== 0) {
//             result = num1 / num2;
//             console.log(num1 + " / " + num2 + " = " + result);
//         } else {
//             console.log("Error: Division by zero!");
//         }
//         break;

//     default:
//         console.log("Invalid operator!");
// }
