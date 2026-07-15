//for loop 
/*for (intialization;Condition; counter){

}*/

/*let even = "";
let odd = "";

for(let i = 1; i <= 10; i++){

    if(i % 2 == 0){
        even += i;
    }
    else{
        odd += i;
    }

}

console.log(even + " Even");
console.log(odd + " Odd");*/

// while loop 
/*while (condition){
Statement
    couunter
}*/
/*let val=10;
while(val>=0){
    console.log(val)
    val--;
}*/

/*let arr=[2,3,5,6]
let i=0
let sum =0
while(i<arr.length){
    sum=sum+arr[i]
    i++;
}
console.log(sum)*/
//do while 
let num=50;
do{
    console.log(num)
    num++
}
while( num<=60)
    //break
/*for(let i=1;i<=20;i++)
{
    if(i%2==0){
        if(i==10){
            break
        }
 
   console.log(i)          
    }
}*/
//continue
for(let i=1;i<=20;i++)
{
    if(i%2==0){
        if(i==10){
            continue
        }
 
   console.log(i)          
    }
}