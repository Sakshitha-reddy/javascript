// let number=prompt("enter a number:");

// if(number%5===0){
//     console.log(number,"multiple of 5");
// }else{
//     console.log(number,"not a multiple of 5");
// }

// let score =prompt("enter your score:");
// if(score>=80 && score<=100){
//     console.log("grade is A");//grade="A";
// }else if(score>=70 && score<=79){
//     console.log("grade is B");//grade="B";
// }else if(score>=60 && score<=69){
//     console.log("grade is C");//grade="C";
// }else if(score>=50 && score<=59){
//     console.log("grade is D");//grade="D";
// }else if(score>=0 && score<=49){
//     console.log("grade is F");//grade="F";
// }else{
//     console.log("Invalid grade");//console.log(grade);
// }

//loops for of
// let str="sakshitha";
// for(let i of str){
//     console.log(i);
// }

// //loops for in
// let student={
//     name:"sakshi",
//     age:20,
//     cgpa:9.5,
//     isPass:true,
// }

// for(let i in student){
//     console.log(i,student[i]);
// }

// for(let i=0;i<=100;i++){
//     if(i%2===0){
//         console.log(i);
//     }
// }


//number game
// let guessNum=78;
// let num=prompt("enter a number 1 t0 100:");

// while(num!=guessNum){
//     num=prompt("you entered wrong number ,enter again:");
// }
// console.log("you entered correct number");

//template literals

let obj={
    item:"pen",
    cost:10,
}

console.log("the cost of",obj.item,"is",obj.cost,"rupees");

//temptate literal
console.log(`the cost of ${obj.item} is ${obj.cost} rupees`);

//last practise
let fullName=prompt("enter your name");

console.log("@"+fullName+fullName.length);