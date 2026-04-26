let lista = document.querySelectorAll("a");
let active = "intro";
let zindex = 2;
 lista.forEach((a)=>{
   a.addEventListener("click",(event)=>{
     let value = a.dataset.tab;
     let ancientTab = document.querySelector(".tab.active");
    if(ancientTab) ancientTab.classList.remove("active");
     if(value && value != active){
      zindex++;
       let tabactive = document.getElementById(value);
       tabactive.style.zIndex = zindex;
       active = value;
       tabactive.style.setProperty("--x",event.clientX + "px");
       tabactive.style.setProperty("--y",event.clientY + "px");
       tabactive.classList.add("active");
     }
   })
 })
