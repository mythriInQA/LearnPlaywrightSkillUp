var v = 0;
let l = 10;
const c = 20;

var browser = "chrome";
var browser = "firefox"; // var allows redeclaration

//let language = "JavaScript";
//let language = "Python"; // SyntaxError: Identifier 'language' has already been declared

var testCases = ["Login", "Logout", "Sign up"];

for(var i = 0; i<testCases.length;i++){
    console.log("Running TestCases : " +testCases[i])
}

console.log("loop counter leak outside: " +i);