 let liste_tache=[];
let i=1;
load_liste();
const ajouter_tache=()=>{
 let obj={};
 if(document.querySelector(".js-input-tache").value ===""|| document.querySelector(".js-input-date-de-tache").value==="" || document.querySelector(".js-input-heure").value==="")
 {alert("Veuillez entrez la tâche, la date ainsi que l'heure.");
 }else{
 const tache = document.querySelector(".js-input-tache").value;
 const date = document.querySelector(".js-input-date-de-tache").value;
 const heure=document.querySelector(".js-input-heure").value;
 const id=i;
 obj.tache=tache;
 obj.date=date;
 obj.heure=heure;
 obj.id=id;
 liste_tache.push(obj);
 document.querySelector(".contient-tout").innerHTML+=`<div class="une-tache js-une-tache" data-id="${id}"> <div class="part1"><button class="effacer js-effa" data-id="${id}" onclick="p('${id}');">Effacer</button></div> <div class="part2">${tache}</div> <div class="part3">${date}</div><div class="part4">${heure}</div><div class="part5"><input type="checkbox"></div> </div>`;
 document.querySelector(".js-input-tache").value="";
 document.querySelector(".js-input-date-de-tache").value="";
 document.querySelector(".js-input-heure").value="";
  i+=1;
  save_liste();
 };

};
function p(lid){
 document.querySelectorAll(".js-une-tache").forEach((cont)=>{
  if(lid === cont.dataset.id){
   cont.remove();
  }
 });
 let liste2=[];
 liste_tache.forEach((task)=>{
  if(lid!==String(task.id)){
   liste2.push(task);
  }
 });
 liste_tache=liste2;
 save_liste();
};

function save_liste(){
const a =JSON.stringify(liste_tache);
 localStorage.setItem('liste_tache', a);
}
function load_liste(){
if("liste_tache" in localStorage){
 liste_tache=JSON.parse(localStorage.getItem("liste_tache"));
 liste_tache.forEach((task)=>{
  document.querySelector(".contient-tout").innerHTML+=`<div class="une-tache js-une-tache" data-id="${task.id}"> <div class="part1"><button class="effacer js-effa" data-id="${task.id}" onclick="p('${task.id}');">Effacer</button></div> <div class="part2">${task.tache}</div> <div class="part3">${task.date}</div><div class="part4">${task.heure}</div><div class="part5"><input type="checkbox"></div> </div>`;
 });
 i=liste_tache.length + 1;
};
}