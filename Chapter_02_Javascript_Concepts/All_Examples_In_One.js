// ============================================================
// Learn Playwright - ALL EXAMPLES IN ONE
// ============================================================

// ============================================================
// SECTION 1: BASICS (From 01_Basics.js, 02_JS.js, 03_Verify Setup.js, 04_Hotcode.js)
// ============================================================

// 1.1 Hello World
console.log("Hello,Ankit");

// 1.2 Declaring variables with let
let a=9;
console.log(a);

// 1.3 Process information
console.log(process.platform);
console.log(process.arch);
console.log("node version",process.version);

// 1.4 Functions and loops
function add(a, b) {
    return a + b;
}
let result;
for (let i = 0; i < 1000000000; i++) {
    result = add(i, i+1);
}
console.log("after 10000000000 calls :",result);


// ============================================================
// SECTION 2: JAVASCRIPT CONCEPTS (From 05_JS_Basics.js)
// ============================================================

// 2.1 var and reassignment
var v = 9;
console.log(v);
v=10;
console.log(v);


// ============================================================
// SECTION 3: IDENTIFIER RULES (From 06_Indetifier_Rules)
// ============================================================

// 3.1 Valid Identifiers
var v=10;
var ankit="hello";
var ankit$dwivedi= "hello";
//var _ankit= how may I help you; starts with _ is also valid
var ankit_dwivedi= "hello";
var ankit2dwivedi= "hello";
var ankit123 = "Hi";

console.log(v);
console.log(ankit);
console.log(ankit$dwivedi);
console.log(ankit_dwivedi);
console.log(ankit2dwivedi);
console.log(ankit123);

// 3.2 Invalid Identifiers (commented out to prevent errors)
// var 1ankit= hello; // starts with number is not valid
// var ankit dwivedi= hello; // space is not allowed in variable name

// 3.3 Unicode Identifiers - variable names can also contain unicode characters
var ankit日 = "unicode example";
var π = 3.14159;
var café = "coffee";

console.log(ankit日);
console.log(π);
console.log(café);
