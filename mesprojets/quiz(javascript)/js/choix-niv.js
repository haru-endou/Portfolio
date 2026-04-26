import {QQ} from "./main.js";
let quest = [];
let choix = document.querySelectorAll(".choix");

function passquest(){
  localStorage.setItem("quest",JSON.stringify(quest));
  window.location.href="../html/question.html"
};


choix.forEach((c)=>{
  if(c.dataset.choix == "1"){
    c.addEventListener("click",()=>{
     for(let i=0 ;i<10; i++){
       quest.push(QQ[i]);
     };
     passquest();
    });
  }else if (c.dataset.choix == "2") {
  c.addEventListener("click", () => {
    for (let i = 0; i < 20; i++) {
      quest.push(QQ[i]);
    };
    passquest();
  });
}else if (c.dataset.choix == "3") {
  c.addEventListener("click", () => {
    for (let i = 0; i < 50; i++) {
      quest.push(QQ[i]);
    };
    passquest();
  });
};

});