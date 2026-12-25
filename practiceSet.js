function myfunction(str){
    let cnt=0;
    for(const char of str){
        if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u"){
            cnt++;
        }
    
    }
    console.log(cnt);
}

myfunction("sakshi");


//set 2
const countVowels=(str)=>{
    let count=0;
    for(const char of str){
        if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u"){
            count++;
        }
    
    }
    console.log(count);
    }


    //set 3
    let arr=[1,2,3,4,5];
    arr.forEach((val)=>{
        console.log(val*val);
    });
    
