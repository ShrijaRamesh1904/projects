let uname="Ecmascript"
console.log(uname)
let lname= "javascript"
let Lname="dynamically type"
console.log(Lname,lname)
let $lname="single page application"
let _name= "spa"
console.log($lname,_name);
//camel case
//pascal case
//under case
var age =13;//declaration and initialization
var age;// declaration
age=30;// initialization and assigning
var age =70;// re-declaration
age=80;//re-initialization and assign
console.log(age)
//let newage=150;
let newage;
newage=150;
//let newage=30; //re-declare is not possible 
newage = "hundred"//resign possible
console.log(newage);
const employees ="abc"
//const employees="xyz"// cannot resign re-declare it is fixedd declared
//printing statements
alert(employees)
document.writeln(newage)
confirm(newage)// cancel feature is working from alter
//let userage=prompt("Enter your age")
//console.log(userage)
//let userage; 
//console.error( userage);
let userage;
console.warn(userage)
//console.clear()
//primitive data  type
var num=120;
var num=1.25;
///string
let userName="javascript"
userName='js'
//bollean
let condition =true;
condition =false;
let novalue;
//null 
let emptyvalue=null;
console.log( num,userName,condition,novalue,emptyvalue)
// non primitive data type
//array
let multipleusers=["react js", "javascript","java"]
console.log(multipleusers)
console.log(multipleusers[0],multipleusers[2])
console.log(multipleusers.length)
console.log(multipleusers.length-1)
console.log( multipleusers[ multipleusers.length-1])
//object
let vehicle={
    vehicleType: "four wheeler",
    brand : "hyundai",
    price: 100000,
    fuelType :"petrol"

}
console.log( vehicle)
console.log( vehicle.price)
