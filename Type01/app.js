"use strict";
// var a = 90;
// var b = 78
// tuples
let arr = ["hersh", 22];
// Enums enumurations 
var userRoles;
(function (userRoles) {
    userRoles["ADMIN"] = "admin";
    userRoles["GUEST"] = " guest";
    userRoles["SUPER_ADMIN"] = "super_admin";
})(userRoles || (userRoles = {}));
// unknown , void , null , Undefined , Never 
// let a: Number; // any by default 
// a = 16;
// a = "harsh"
// if(typeof a === "string")
//    a.toUpperCase();
function abcd() {
    while (true) { }
}
abcd();
console.log("heyy");
// type Annotations
let a;
a = 12;
a = true;
a = "pratiksha";
const obj = {
    name: "pratiksha",
    email: "pratishapandey239@gmail.com",
    paassword: "abcdefg"
};
function getDataOfUser(obj) {
    obj.name;
}
