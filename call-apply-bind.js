ename="dhana"
/*let employees={
    name :"shrija",
    id :"213",
    gender:'f',
    intro: (a,b )=>{
        console.log( a+b,this.name)// it show the ouput in window

    }
}
console.log(employees.name)
console.log(employees.id)
console.log(employees.intro(1,2))
ename="dhana"*/
let person1={
 name :"shrija",
    name1:"dhana",   
}
let employees={
    id :"213",
    gender:'f',
    intro:function(a,b){
        console.log(this.name1+" "+this.name+(a+b))
    }
}
employees.intro.call(person1,10,20)
employees.intro.apply(person1,[10,20])
let newdet =employees.intro.bind(person1,10,20)
console.log(newdet())