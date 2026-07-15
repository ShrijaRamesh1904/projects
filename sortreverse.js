/*let arr =[5,7,9,4,1,3,2,20,19,26,30 ,"&",""]
//sorted in ascci order---------
arr.sort()
console.log(arr)
//reverse method-------
let  arr1=[4,5,6.7]
arr1.reverse()
console.log(arr1)
let arr2=[1,2,3,4,5,8]

console.log(arr2.includes(6))*/
//join method---------
/*let arr=[1,2,3,4]
let joinval=arr.join("0")
console.log(joinval)
let stringval=arr.toString("name")// ----- is not consider
console.log(stringval)*/
//index&lastof index--------------
//let arr =[10,50,40,40,30,20,50] /*left to right search
//let newindex =arr.indexOf(30) //  2 is starting index & the num is not in arr o/p is -1
//console.log(newindex)*/
/*let arr=[20,30,40,50,40]
let findindexfromlast =arr.lastIndexOf(30)//right to left
console.log(findindexfromlast)*/
//higher order method***its manipulated api data
//for each()---
//map()----
let fruits=["apple","mango","watermelon","banana"]
/*fruits.forEach(printfruit)
function printfruit(currentelement,index,totalarr){// this is cl back function
console.log(currentelement,index,totalarr)
}
fruits.map(function(currentelement,index,totalarr){
console.log(currentelement,index,totalarr)
}
)*/
 /*let newarr=fruits.forEach(celement => {
    // only modifying
    console.log(celement.toUpperCase())
    return celement 
    // its not return any val
});
console.log(newarr)
let newarr1=fruits.map((celement,index )=> { 
    // in this map method already inbuild default whenever return startment there or not it creating the array
    return { id: index+1 ,fruits:celement}
});
console.log(newarr1)
//chaining method// multiple method 
let arr2=fruits.map(celement=>celement.toUpperCase()).sort().fill("123")

console.log(arr2)
let arr3=fruits.forEach(celement=>celement.toUpperCase()).sort().fill("123")
console.log(arr3)*/
///condition statement
/*let arr2=fruits.map((celement)=>{
    return celement=="apple"
})
console.log(arr2)*/
// filtervs find--------------
/*let employees=[
{employees:"shrija",sal:45000},
{employees:"dhana",sal:50000},
{employees:"ramesh",sal:60000},
]
let filterdata =employees.filter(val=>val.sal>40000).fill("123")
console.log(filterdata)
employees.filter(val=> console.log(val))
console.log(filterdata)
//find method
/*let filterdataByfind=employees.find((val)=>{
    console.log(val)
return val.sal>46000

}
)
console.log(filterdataByfind)*/
// array method 
let  arr =[1,2,3,4,56,]
arr.sort((a,b)=>{// passing two values only
return a-b
})
// a-b = positive =swapping= asscending
   //a-b = negative =no swapping 
   // b-a =positive = swapping descending
  // b-a = negative = no swapping
console.log(arr)
let numarr=[10,20,30,true,"100"]
let descendingsort=numarr.sort((a,b)=>{return b-a})
console.log(descendingsort)
//some like or &every like and
/*let arr1 =[1,2,3,45,]
 let values =arr.some((ele,ind,arr)=>{
    return ele%2==0
 })
 console.log(values)*/
 let arr1 =[1,2,3,45,]
 let values1 =arr.every((ele,ind,arr)=>{
   // return ele%2==0
 })
 console.log(values1)
 // normal method
 let  newarr  =[1,2,3,45,6,]
 //let total=0
 /*for(i=0;i<newarr.length;i++){
    total= total+newarr[i]
 }
 console.log(total)*/
 //reduce method accepct two valurs cal back nd initial val
 let reduced =newarr.reduce((acc,cElement,index,array)=>{ return acc+cElement},0)
 console.log(reduced)
 let employees=[
 {ename:"xyz",sal:30000},
 {ename:"xz",sal:30000},
 {ename:"abc",sal:30000},
 {ename:"mmm",sal:30000},
 ]
let calallelement=employees.reduce((acc,celement)=>{return acc +celement.sal},0)
 console.log(calallelement)