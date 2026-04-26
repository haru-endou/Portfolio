let quest = JSON.parse(localStorage.getItem("quest"));

localStorage.removeItem("quest");

let ctn = document.getElementById("ctn");

let ctntimer = document.createElement("div");
ctntimer.id = "ctnTimer";
ctn.appendChild(ctntimer);

let u = 0;

let form = document.createElement("form");
form.id = "formulaire";
let divv = document.createElement("div");
divv.id="ctn-btn-sub";
let sub = document.createElement("button");
sub.type = "submit";
sub.id="btn-sub";
sub.textContent="Terminer";
divv.appendChild(sub);

quest.forEach((q)=>{
  let ctn_q = document.createElement("div");
  ctn_q.className = "ctn-q";
  let qe = document.createElement("h1");
qe.innerHTML = q.question;
qe.className = "qe";
let ctn_sugg_rep= document.createElement("div");
ctn_sugg_rep.className = "ctn_sugg_rep";
q.reponses.forEach((rep)=>{
  let reponse = document.createElement("div");
  reponse.className="rep";
  let l= document.createElement("label");
  l.htmlFor="r"+u;
  l.textContent=rep;
  l.className="lab_rep";
  let r = document.createElement("input");
  r.type = "radio";
  r.name = "r"+u;
  r.value = rep;
  r.innerHTML = rep;
  r.className="r_rep";
  reponse.appendChild(r);
  reponse.appendChild(l);
  ctn_sugg_rep.appendChild(reponse);
});
ctn_q.appendChild(qe);
ctn_q.appendChild(ctn_sugg_rep);
form.appendChild(ctn_q);
u++;

});

form.appendChild(divv);
ctn.appendChild(form);
let f = document.getElementById("formulaire");

f.addEventListener("submit",(e)=>{
  e.preventDefault();
 compteScore();

});

function compteScore(){
  let tab=[];
  let data = new FormData(f);
for (let [key, value] of data.entries()) {
   tab.push(
     {
       q: key,
       rep : value
     }
   );
};
let score = 0;
let index = 0;
tab.forEach((re)=>{
  if(re.rep == quest[index].bonneReponse){
    score += 10;
  };
index++;
}); 

let dataScore = {score : score, nq: quest.length};

localStorage.setItem("dataScore", JSON.stringify(dataScore));
clearInterval(inter);

window.location.href="../html/terminer.html";

};

let dure = 200;

let timer = document.getElementById("ctnTimer");

let t = document.createElement("span");
t.id = "temps";
t.textContent = dure; 
timer.appendChild(t);

let te = document.getElementById("temps");

let inter = setInterval(()=>{
  dure--;
  t.textContent = dure;
  timer.replaceChild(t,te);
  if(dure == 0){
    compteScore();
  };
},1000);

