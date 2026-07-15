/*function add(a){
    return function(b){
return function(c){
console.log(a+b+c)
}
    }
}
add(10)(3)(30)*/
 //self invoke closure iife (immediately invoked  function expression)

 (function ( username,age){
console.log("self invoke  function ",username+age)
 })("shrija",21)
 //closure
 
 function outerfunction(){
    let outervariable="im from outer scope"
    function innerfunction(){
        console.log(outervariable)
    }
    return innerfunction
 }
 let innerfun=outerfunction()
 innerfun()