//var functionscope is a its works inside & outside the block
/*function outerfunction(){

if(true){
    var functionvar="im a variable" 
    
}
 console.log(functionvar)
}
outerfunction()*/
/*function blockvariable(){
    let blockscope="block scope variable"
    if(true){
//let blockscope="block scope variable"
const blockscope1=" im a const variable"
    console.log(blockscope1)
     console.log(blockscope)
    }

 
}
blockvariable()*/
/*var globalscopevar="im accessible global context"
let blockscope ="im let variable "
const blockscope1 ="im const variable"
console.log(window.globalscopevar)
console.log(blockscope)
console.log(window.blockscope1)*/
// this is globalvariablescope
/*let a=10
var b=30
const c=40
// this is function scope and normally is does'nt re-inisitialized but function scope is working re-inisitialise process
 function accessgloballocalvar(){
 var b=100;
 let a=100
 const c=90
 function innerfunction(){
    var b=100;
 let a=35
 const c=90
 console.log(a+b+c)
 }
 innerfunction()
 console.log(a+b+c)
}
 accessgloballocalvar()

 console.log(a+b+c);*/


function testscope (){
    if(true ){
    var a=10
    let b=20
}
console.log(a)
console.log(b)
}
testscope()
