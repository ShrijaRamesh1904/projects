/*let arr=[10,20,30,]
let [a,,c]=arr
console.log(a,c)*/
/*let nestarr=[1,2,34,4,[4,5,6,7,[7,8,9]]]
let [ a,b,c,d,[a1,b1,[a2,b2]]]=nestarr
console.log(a,a1,a2)*/
let nestarr=[1,2,34,4,[4,5,6,7,[7,8,9]]]

let [a,b,c,d,[a1,b1,,, [a2,b2]]] = nestarr

console.log(a,a1,a2,b2)
