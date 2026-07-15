function f1(){
    console.log("first ")
}
function f2(){
    console.log("second")
}
function f3(){
    console.log("third")
}
function f4(){
    console.log("fourth")
}
f1()
 setTimeout(f2,2000)

f3()
f4()
//call back queue
//1. micro task queue
// .promise

//2.macro task queue
//.settimeout
//set interval----loop implement
// event loop----priority is microtask