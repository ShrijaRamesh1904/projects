// charAt
let name="shrija"
console.log(name.charAt( name.length-1))

//charcodeAt
let name1="sHrija"
console.log( name1.charCodeAt(0))
//concat
let newstr = name.concat(name1)
console.log(newstr)

//includes
let str2="shsssss"
console.log(str2.includes("h",3))
//indexof
//let str3="dhana"
//console.log(str3.indexOf("h",1))
//lastindexof
let str3="dhanadhana"
console.log(str3.lastIndexOf("h",5))
//repeat
let newarr5="shrija"
console.log(newarr5.repeat(3))

//replace/ replaceall
let arr5="js is a script lan js"
console.log(arr5.replaceAll("js", "javascript"))
//slice
let arr6="shrija"
console.log(arr6.slice(1,5))
//substring & substr
let arr7="shrija"
console.log(arr6.substring(2,3))
//split
let word ="iam -shrija"
console.log(word.split("-",1))
//startswith 
let words ="hii my sri"
console.log(words.startsWith("m" ,4))
//endwith
let words1 ="hii my sri"
console.log(words.endsWith("r" ,words1.length -1))
console.log(words.endsWith("my" ,words1.length-4))
//touppercase
console.log(words.toLowerCase())
console.log(words.toUpperCase())
//trim
console.log(words.trim())
console.log(words.trimStart())
console.log(words.trimEnd())