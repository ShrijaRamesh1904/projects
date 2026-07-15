 //console.log(document.body)
 let heading =document.getElementsByTagName("h1")
 console.log(heading)
 // get element class name
 let para =document.getElementsByClassName("para")
 console.log(para)
 let unique =document.getElementById("unique")
 console.log(unique)
 let nameattri= document.getElementsByName("input")
 console.log(nameattri)
 //query selectedall
 /*let selctall=document.querySelector("h1")
 console.log(selctall)*/
 let selctall=document.querySelector(".para")
 console.log(selctall.innerHTML)
 //let multielement=document.querySelectorAll("h1")
  //let multielement=document.querySelectorAll(".para")
  let multielement=document.querySelectorAll("#unique")
 console.log(multielement)
 let newelement =document.createElement("h2")
 console.log(newelement)
 newelement.innerText="manipulating phase"
 console.log(newelement)
 document.body.append(newelement)