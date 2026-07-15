//arithmatic 
/*console.log( 10+20);
console.log(40-100)
console.log( 20*2)
console.log( 20/2)// quotient=10
console.log(20%2)// modulus reminders==0
console.log(3**2)// exponential
//incerment- decrement
let num=10;
num++
num--
console.log(num)

//post increment
//substitute
//operation
//increment*/
let num=20//21//22
//let num1=num++//20
//num1=20++
//num1=20
let num1=num++ + num++

console.log(num1 ,num)
 //pre-increment
 let newnum=40;//41
 //let newnum1= ++newnum
 let newnum2= ++newnum + ++newnum
 console.log(newnum,newnum2)
 let  num4=10;//8
 let num5 = num4-- + num4-- //10+9

 console.log(num4,num5)
 //assignment operation
 let  age1=20;
 age1+=20
 let additional =100
 age1+=additional
 age1-=10
/* age1*=2
 age1/=2
 age1%=2*/
 age1**=2
 console.log(age1)
 //relationnal operator
 console.log(10>20)
 console.log(10==10)
 console.log(10>=3)
 console.log(40==="40")//strict equal
console.log("40"!=="40")//strict equal first priority is data valeues
//lodical operators
//logical AND (&&)
/*
cond1 cond2 result 
true  true   true 
true  false   false 
flase false    false*/
let age =18
console.log(age>=18 && age<=18)
let idproof= "adhaar" 
console.log(idproof== "pancard" && idproof ==" driving license")
//logical OR (||)
/*
cond1 cond2 result 
true  true   true 
true  false   true
flase false    false*/
let password ="123"
console.log(password=="123"|| password=="234")
//logical NOT(!)
console.log(!10>4)
console.log(!"true")