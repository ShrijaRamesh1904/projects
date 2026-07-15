const { Children } = require("react")

function manipulateElement(){
    let newelement =document.createElement("li")
 //newelement.innerText="<a>link</aitem-5"
 //newelement.innerHTML="<a>link</aitem-5"
 //newelement.textContent="<a>link</aitem-5"// resign
 
 //document.body.append(newelement)
 let input =document.querySelector("input")
 //console.log(input.value)
 newelement.innerText=input.value
 //console.log(newelement)
 let orderlist=document.querySelector("ol")
 //orderlist.append("next node",newelement)// trigger  from url
 //orderlist.appendChild(newelement) //it not accepts text node it only accept element tag
//orderlist.insertBefore( newelement,orderlist.children[2])
//orderlist.replaceChild(newelement,orderlist.children[1])
//orderlist.removeChild(orderlist.children[0])
//orderlist.remove()//remove element
//------ dynamic cascading
newelement.style.color="green"
newelement.style.textShadow="10px 10px 1px black,"
orderlist.prepend("dishes",newelement)
}
