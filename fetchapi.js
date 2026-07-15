fetch("https://fakestoreapi.com/users")
    /*.then((response) => {
        if(!response.ok){
            throw new Error("data not found")
        }
        else{
            return response.json()
        }
        console.log(response.ok)
        return response.json()
    })
    .then((data) => {
        console.log(data)
    })
    .catch((error)=>{console.log(error.message)})*/
     async function fetchdata(){
        try {
            let response = await fetch("https://fakestoreapi.com/users")
            method:
            if(!response.ok){
                throw new Error("data not found")
            }
            else{
                let data =await response.json()
                console.log(data[0])
            }
        
            }
        
      catch(error){
console.log(error.message)
      }
      finally{

      }

    }
fetchdata()