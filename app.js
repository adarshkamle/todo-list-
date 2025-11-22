function add(){
  let input =   document.getElementById("text").value ; 
   let  list = document.querySelector("ul");
  let li = document.createElement("li"); 
   li.innerText= input;
  list.appendChild(li)

  let  btn1 =   document.createElement("button"); 

  btn1.innerText= "remove"; 

  btn1.onclick =  function(){
    li.remove();
  }
   
  li.appendChild(btn1); 
btn1.style.width = "10rem";
btn1.style.height = "2rem";
btn1.style.borderRadius = "5px";
btn1.style.backgroundColor = "black";
btn1.style.color = "white";

}