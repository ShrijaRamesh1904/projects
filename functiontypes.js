//named function 
/*function add(uname)
{
    console.log("named function"+uname)
}
add("im a function")
//ananomous
let ananfun =function(a,b)
{
    console.log("ananomous function"+a*b)
}
ananfun(20,30)
//arrow function
let fatarrow=(a,b)=>
console.log("arrow function"+ (a+b))

fatarrow(30,40)
let firstname ="shrija"
let returnedfun=fname => fname

let finaloutput =returnedfun(firstname)
console.log(finaloutput)*/

///higher order function1(){
function function1(){
    console.log("im a higher order function ")
}
function function2(){
    console.log("im call back function")
}
function1(function2())
//example 
function add(callback,a,b )
{
    console.log(a+b)
callback(100,200)
}
function sub(num1,num2 ){
    console.log(num1-num2)
    
}
add(sub,20,7)