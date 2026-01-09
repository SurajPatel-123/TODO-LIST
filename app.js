let inp=document.querySelector("input");
let btn=document.querySelector("button");
let ol=document.querySelector("ol");

btn.addEventListener("click", function(){
    let item=document.createElement("li");
    item.innerText=inp.value;
    let delbtn=document.createElement("button");
    delbtn.classList.add("delbtn");
    delbtn.innerHTML= '<i class="fa-solid fa-trash"></i>';
    item.appendChild(delbtn);
    ol.appendChild(item);
    inp.value="";
})
ol.addEventListener("click",function(event){
    if(event.target.nodeName=="BUTTON"){
        let listItem=event.target.parentElement;
        listItem.remove();
    }else if (
    event.target.classList.contains("delbtn") ||
    event.target.closest(".delbtn")
  ) {
    let listItem = event.target.closest("li");
    listItem.remove();
  }
})
inp.addEventListener("keypress",function(event){
    if(event.key=="Enter"){
        btn.click();
    }
})
















