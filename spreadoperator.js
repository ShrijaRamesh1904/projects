let hobbies=["dance","music"]
let hobbies1=["readig","playing"]
let newArr =[...hobbies,...hobbies1]
//changing
newArr[0]="singing"
console.log(newArr)
// object  
let = empemployees={
    empid:"12345",
    name:"shrija ",
    upskill:"fullstack develpoer"

}
let team={
    ...empemployees, empsal:400000,teamsig:"fullstack"
}

console.log(team)
//rest parameter
function restpara(a,b,...arr){ /*-----*/
console.log(a,b,arr)
}
restpara(1,2,3,4)