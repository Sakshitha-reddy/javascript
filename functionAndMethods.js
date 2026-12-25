function myFunction(){
    console.log("hello world");
    console.log("We are learning JS :)");
}

myFunction();


function myFunction2(msg){//parameter
     console.log(msg);
}

myFunction2("I love JS");//arguement

function sum(a,b){
    console.log(a+b);
}

sum(77,6);


//arrow functions

const arrSum=(a,b)=>{
    console.log(a+b);
}


//for each loop
let arr=["delhi","mumbai","hyd"];
arr.forEach((val)=>{
    console.log(val);
});