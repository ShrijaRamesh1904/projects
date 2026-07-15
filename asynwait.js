let newpromise=new Promise((fullfilled,failure)=>{
    let datareceive=false
    if(datareceive){
        fullfilled("data fetched successfully ")
    }
    else {
        //failure( "data not found")
        throw new Error("search proper data")
    }
})
//newpromise.then(message=> console.log(message))
 async function executepromise(){


try{
let message= await newpromise
let newmessage=await newpromise
console.log(message)
console.log(`next message: ${newmessage}`)
}
catch (error){
console.log(error.message)
}
finally{
console.log("end")
}
 }

executepromise()
console.log("last")

