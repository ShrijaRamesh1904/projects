let person={
    pnam:"shrija",
    page:21,
}
console.log(person)
//obj create
//let arr=[1,2,3,45,]
//console.log(arr)
//obj.create
let newobj=Object.create(person)
//console.log (newobj.__proto__)
//console.log (newobj.page)
//newobj.location="tamilnadu"
console.log(Object.getPrototypeOf(newobj))
//assign
let person1={
    id:1233,
    name1:"dhana"
}
    let obj1=Object.assign(person1,{role:"software developer"})
//console.log(person1)
console.log(obj1)
//obj.entries
let employee={
    ename:"shrija",
    erole: "software developer"
    
}
let obj2 = Object.entries(employee,)
console.log(obj2)
//obj.fromentries
let normal =Object.fromEntries(obj2)
console.log(normal)
//keys
let onlykeys= Object.keys(normal)
console.log(onlykeys)
//objvalues
let onlyvalues=Object.values(normal)
console.log(onlyvalues)
//obj freeze
let newid={
    id:1

}
Object.freeze(newid)
newid.name="shrija"
newid.id="edddd"
console.log(newid)
//frozen 
console.log(Object.isFrozen(newid))