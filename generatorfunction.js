function* generatorfunction(){
yield "first val"
yield "second val"
yield "third val"
return "finalval"
}
let generator=generatorfunction()
console.log( generator.next().value)
console.log( generator.next())
console.log( generator.next())
console.log( generator.next())