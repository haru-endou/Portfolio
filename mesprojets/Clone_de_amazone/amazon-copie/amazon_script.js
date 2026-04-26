import {listeProduit} from './liste-produit.js';

const AmazoneJs={
  panier : [],
  obtenirPanier(){
    if(localStorage.getItem("panier")=== null){
      this.panier=[];
    }else{
      this.panier = JSON.parse(localStorage.getItem("panier"))
    }
  },
  updatequantitepenier() {
  let finalquantity = 0;
  this.panier.forEach((article) => {
    finalquantity += article.quantite;
  });
  document.querySelector(".js-quantitepanier").innerText = finalquantity;
},

 genererProduitsHtml() {
   let contientProduit = "";
   listeProduit.forEach((leproduit) => {
     contientProduit += `<div class="produit">
     <div class="image-produit">${leproduit.image}</div>
     <div class="nomproduit">${leproduit.nom}</div>
     <div class="evaluationEtNombreavis"> <span>${leproduit.evaluation.etoiles} </span> <span class= "avis">${leproduit.evaluation.avis}</span> </div>
     <div class="prixProduit">$${(leproduit.prixencent / 100).toFixed(2)}</div>
     <select class="quantiteProduit js-quantiteProduit-${leproduit.id}">1
       <option value=1>1</option>
       <option value=2>2</option>
       <option value=3>3</option>
       <option value=4>4</option>
       <option value=5>5</option>
       <option value=6>6</option> 
       <option value=7>7</option>
       <option value=8>8</option>
       <option value=9>9</option>
       <option value=10>10</option>
     </select>
     ${leproduit.extraInfoHtml()}
     <div class="text-ajouter" data-id="${leproduit.id}">Ajouté</div>
     <button class="bouttonajouter ajoutdanspanier" data-produit-id = "${leproduit.id}">Ajouter au panier</button>
  </div> `;
   });
   
   document.querySelector(".lesproduits").innerHTML = contientProduit;
 },
 
 ajouterDansPanier(id){
  const idduproduit = id;
  const quant = Number(document.querySelector(`.js-quantiteProduit-${idduproduit}`).value);
  let matchingitem;
  this.panier.forEach((item) => {
    if (idduproduit === item.idprod) {
      matchingitem = item;
    }
  });
  if (matchingitem) {
    matchingitem.quantite += quant;
  } else {
    this.panier.push({
      idprod: idduproduit,
      quantite: quant
    })
  };
  this.savepanier();
  this.updatequantitepenier()
  this.nombre_article();
  this.ajoutpanier(id);
},

savepanier() {
  localStorage.setItem("panier", JSON.stringify(this.panier));
},

nombre_article() {
  let nombre = 0;
  this.panier.forEach((produit) => {
    nombre += 1;
  });
  document.querySelectorAll(".nombre-article").forEach((number) => {
    number.innerText = nombre;
  })
},

n:0,

ajoutpanier(boutton_id){
  let a,b;
  document.querySelectorAll(".text-ajouter").forEach((text)=>{
    if(boutton_id===text.dataset.id){
      a=text;
    }
  }
  );
  clearTimeout(this.n);
  a.classList.add("text-ajouter2");
 b = setTimeout(()=>{a.classList.remove("text-ajouter2")},3000);
 this.n=b;
},

};
AmazoneJs.obtenirPanier();
        AmazoneJs.updatequantitepenier();
      AmazoneJs.genererProduitsHtml();
     
document.querySelectorAll(".ajoutdanspanier").forEach((boutton)=>{
      boutton.addEventListener("click",()=>
    {
      AmazoneJs.ajouterDansPanier(boutton.dataset.produitId);
    }); });
    