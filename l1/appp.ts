// In TyoeScript we have data types like number String , boolean 

function add(num1 : number , num2 : number , printResult : boolean , text : string){
    
    // this one not a goood practice 
    // if(typeof num1 === "number" && typeof num2 === "number"){
    //     return num1 + num2;
    // }else{
    //     return +num1 + num2;
    // }

    if(printResult){
        console.log(`${text} ${num1+num2}`);
    }else{
        return num1 + num2;
    }
}

const n1 : number = 30; // number 
const n2 : number = 20; // number 


const printResult = true; // boolean 
const text = "Sum of Two Number is := -> "

const sum = add(n1 , n2 ,printResult , text);
// console.log(sum);
