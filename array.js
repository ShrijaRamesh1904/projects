let flavours=["vannila","butterscortch","chocolate"]
console.log(flavours)
 console.log( flavours[0])
 console.log(flavours.length-1 )
 console.log( flavours[flavours.length-1])
 //array constructor
 let newarray=new Array()
 newarray[0]="first"
 newarray[1]="second"
 newarray[2]="third"
 newarray[3]="fourth"
 console.log(newarray)
 let fruit =["apple"," mango"]
 fruit.push("banana")
 console.log(fruit)
 // object-------
 let userprofile={
    username :"shrija",
    age :21,
    haircolor: "black",
    eyecolor:"brown",
eat :function(){
    console.log("im gonna eat ice cream")
    return "vanilla"
}
 }
 console.log(userprofile.username ,userprofile.age)
 let icecreamtype=userprofile.eat()
 console.log(icecreamtype)
let vehicle={
    "vehicletype":"four-wheeler",
    "price":2000,
"seater type":["two ","three"]
} 
console.log(vehicle.vehicletype)
console.log(vehicle["seater type"][1])
//shorthand assigned property
//dynamic property
let uname="shrija"
let branch="ece"
let dynamicprop="employees"
let person= {
    uname,
    branch,
    ['dynamicprop']:"2335455"
}
console.log(person.uname,person.branch ,person.dynamicprop)