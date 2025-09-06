// var a = 90;
// var b = 78

// tuples
let arr: [string , number] = ["hersh" , 22];

// Enums enumurations 
enum userRoles {
   ADMIN = "admin",
   GUEST = " guest",
   SUPER_ADMIN = "super_admin"
}

// unknown , void , null , Undefined , Never 

// let a: Number; // any by default 
// a = 16;
// a = "harsh"

// if(typeof a === "string")
//    a.toUpperCase();



function abcd(): never {
   while (true){}
}

abcd();
console.log("heyy")

// type Annotations
let a : number | boolean | string

a = 12;
a = true;
a = "pratiksha"

// Interface && Type Aliases 

interface User {
    name : String,
    email:String,
    password : String
}

const obj ={
   name : "pratiksha",
   email : "pratishapandey239@gmail.com",
   paassword : "abcdefg"

}

function getDataOfUser(obj: User) {
       obj.name
}