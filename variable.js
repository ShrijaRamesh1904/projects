/*var a=10  
console.log(a)
let b=5
console.log(b)
const c =12
    console.log(a)*/
    a=40
    console.log("global scope ")
    console.log(a)
    var d =110
    var b=120
    let num1=120
    console.log(num1)
    {
        console.log("block scope   ")
       var b=100

        console.log(a)
    console.log(b)
 console.log(d)
    }
    console.log("global scope ")
    console.log(a)
    function abc(){
        
  console.log("function scope")
 c=25
console.log(c)
    }
    abc ()
    console.log(c)
    console.log(d)
    
    