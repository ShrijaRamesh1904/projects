//resolve
//reject
//pending
let newpromise= new Promise((resolve,reject)=>{
    let datareceive=true;
    if(datareceive){
        resolve("data receive")
    }
    else{
        reject("data not receive")
    }
})
newpromise.then( (message)=>{
    console.log("succes"+message)
    return "next success"+message
})
.then((nextmessage)=>{
    console.log(nextmessage)

})
.catch(console.log)
.finally((end)=>{
    console.log("end")

})
.catch((error)=>{
console.log("failure"+error)
})
//callback function
function fetchprofile(successcallback ,errorcallback){
    let datareceive=false
    if(datareceive){
        successcallback("data received")
    }
    else{
    errorcallback("data not received")
    }
    

}
/*fetchprofile(
    (message)=>{
        console.log(message)
    fetchprofile(
    (nextmessage)=>{
        console.log("nextmessage"+nextmessage)
    },
    ( nexterror)=>{
        console.log("nexterror"+nexterror)
    }
)
},

    (error)=>{ console.log(error)}
)
*/
