let score = JSON.parse(localStorage.getItem("dataScore"));
localStorage.removeItem("dataScore");
let ctn = document.getElementById("ctn");
let ctnApp = document.getElementById("ctnApp");
let app = "";
if(((score.score/10)/score.nq)<0.5){
  app="Vous êtes Null.";
}else if (((score.score / 10) / score.nq) == 0.5) {
  app = "Bien , c'est pas mal.";
}else if (((score.score / 10) / score.nq) <= 0.8) {
  app = "Trés Bien , bien joué.";
}else if (((score.score / 10) / score.nq) <1) {
  app = "Exellent , vous êtes un vraie génie.";
}else{
  app = "Parfait , vous êtes incroyablement intelligent";
};
ctnApp.textContent = app;
let ctnScore = document.getElementById("ctnScore");
ctnScore.textContent = "Votre score est de : " + score.score + "/" + score.nq*10;
