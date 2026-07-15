//if statement
/*let userage=17
if(userage>=18){
    console.log("eligible to vote")
}
else{
    console.log("not elidible to vote")
}

//if else-if statement else if ladder
let hours=14
if(hours>=1&&hours<=6)
{
    console.log("early morning ")
}
else if(hours>=7&&hours<=12){
    console.log("morning")
}
else if(hours>=13&&hours<=18){
    console.log("noon")
}
else if(hours>=19&&hours<=24){
    console.log("night")
}
else{
    console.log("it is not an valid hour")
}*/
//switch statement
/*let trafficlight="yellow"
switch(trafficlight){
    case "red":console.log("stop")
    break;
    case"yellow":console.log("slow done")
    break;
    case"green":console.log("go")
    break;
   default:console.log("pay fine")
}*/
//nested if statement
let age=18
let height=150
let weight=45
if(age>=18){
if(height>=150){
    if(weight>=56){
console.log("you are selected")
    }
else{
    console.log("weight is not matched")
}
}
else{
    console.log("height is not matched")
}
}
else {
    console.log("age is not valid")
}
//ternary operator
//condition ? "statement1":"statement2"
let password=true
password ? console.log("welcome to website "):console.log("password incorrect")


