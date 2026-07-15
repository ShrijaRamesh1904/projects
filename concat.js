//concat()
//slice
//flat()
//fill()
/*let arr=[1,2,3,4]
let arr1=[5,6,7,8]
let newarr=arr.concat(arr1)
arr[0]=111
console.log(newarr,arr)*/
//slice
/*let newarr=[10,20,30,40,50]
let sliced =newarr.slice(1,4)
newarr[0]=101
console.log(sliced,newarr)/*/
//flat 
let arr=[1,2,24,[6,6,6,[2,4,5,[6,7,8,]]]]
let newarr =arr.flat(3)
console.log(arr,newarr)
//fill 
let arr2=[2,3,45,5]
 arr2.fill(101,0,2)

console.log(arr2)