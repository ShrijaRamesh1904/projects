//parent

function traversingparent(){
let getparent=document.querySelector(".child1")
console.log(getparent.parentElement)
console.log(getparent.parentNode)
let getparent1=document.querySelector("html")
console.log(getparent1.parentElement)
let getparent2=document.querySelector("html")
console.log(getparent2.parentNode)
}
traversingparent()
//node -------element node,text node, attributed node
//child 
function selectchild(){
    let getelementclass=document.querySelector(".parent")
    console.log(getelementclass.childElementCount)
    console.log(getelementclass.childNodes)
    console.log(getelementclass.firstChild)
     console.log(getelementclass.firstElementChild)
     console.log(getelementclass.lastElementChild)

    //text node and element node is  called nodelist
    //collectionhtml is only providing element
    
}
selectchild()
//siblings
function selectsibling(){
    let child1 =document.querySelector(".child1")
    console.log(child1.nextSibling)
 console.log(child1.nextElementSibling)
  console.log(child1.previousElementSibling)
  console.log(child1.previousSibling)
  
}
