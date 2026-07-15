/*let arr=[10,20,30]
let length= arr.length
//console.log(length)
for (let i=0;i<=length;i++){
console.log(arr[i])
}*/
//string
//let str="name"
//for(let i=0;i<=str.length;i++)
//{
  //  console.log(str[i])
//}
// for of loop
let arr=[10,20,30,40,]
for(let /*iterator*/ val of arr){
    console.log(val)
}
let str ="javascript"
for (let char of str){
    console.log(char)
}
function* genfunction(){
    yield 1
    yield 2
    yield 3
}
let iterator = genfunction()
for (let val of iterator){
    console.log(val)
}
function* genfunnction2(){
    yield 4
    yield 5 
    yield 6
}
let value=genfunnction2()
for(let val of value){
    console.log(val)
}
//for in loop 
let ob1={
    username:"shrija",
    age:21,
    hobbies:["dance","playgames","singing"],
    familydetails:{
        totalmember:4,
        siblings:2,

    
},
walk(){
    console.log("im walking")
}
}
for (let key in ob1){
    console.log (ob1[key])
}
/*shrija
21
[ 'dance', 'playgames', 'singing' ]
{ totalmember: 4, siblings: 2 }
[Function: walk]*/
let strn="shrija"
for (let key in strn){
    console.log(strn[key]+'k')
}