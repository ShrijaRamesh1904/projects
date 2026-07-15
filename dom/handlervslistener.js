let button1=document.getElementById("1")
let button2=document.getElementById("2")
console.log(button2)
//eventlistener adv is access the multiple tyms 
button1.addEventListener("click",function(){ 
    console.log("first listener")
})
button1.addEventListener("click",function(){
    console.log("second listener")
})
function firstHandler(){
    console.log("first handler")
}
function secondHandler(){
    console.log("second handler")
}
button2.onclick=function(){
    console.log("first handler")
}
    button2.onclick=function(){
    console.log("second handler")
    }
let img=document.querySelector("img")
 let para=document.querySelector("p")

img.addEventListener("mouseover",function(){
    img.src="https://cdn.pixabay.com/photo/2024/06/04/19/28/elephant-8809485_1280.png"
    para.innerText="im a elephant"
    })
    img.addEventListener("mouseout",function(){
    img.src="https://static.vecteezy.com/system/resources/previews/023/617/400/large_2x/cute-little-children-girl-or-kids-cartoon-character-png.png"
    para.innerText="im a baby"
    })
    
    img.style.height="200px"
    
    
    
    