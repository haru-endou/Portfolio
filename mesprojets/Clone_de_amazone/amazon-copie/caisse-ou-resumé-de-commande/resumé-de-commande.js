import {listeProduit} from './../liste-produit.js';
import {date} from "./../../dayjs/dayjs.min.js";
let panier = JSON.parse(localStorage.getItem("panier"));
let registre=[];
if(localStorage.getItem("registre")!== null){
 registre = JSON.parse(localStorage.getItem("registre"));}
let date_option_1 = date.add(7, 'days').format('dddd, D MMMM');
let date_option_2 = date.add(3, 'days').format('dddd , D MMMM');
let date_option_3 = date.add(1, 'days').format('dddd, D MMMM');
const date_option_1_base = date.add(7, 'days').format('dddd');
const date_option_2_base = date.add(3, 'days').format('dddd');
const date_option_3_base = date.add(1, 'days').format('dddd');
verifie_date(date_option_3_base);
verifie_date(date_option_2_base);
verifie_date(date_option_1_base);
panier.forEach((articlePanier) => {
  const produitId= articlePanier.idprod;
  let referencearticle;
  listeProduit.forEach((articleproduit) => {
    if (produitId === articleproduit.id)
    {
      referencearticle = articleproduit;
    };
  });
const infoproduit = `<div class="table-produit js-table-produit" data-table-produit="${referencearticle.id}">
<div class="vrai-date-de-livraison ">Date de livraison :<span class="js-date-de-livraison" data-id='${referencearticle.id}' data-prix-livraison="0" >${date_option_1}</span></div>
<div class="contient">
<div class="colonne-gauche">
  <div class="image-produit">${referencearticle.image}</div>
  <div class="donne-produit">
      <div class="nom-produit">${referencearticle.nom}</div>
      <div class="prix-produit">$${(referencearticle.prixencent / 100).toFixed(2)}</div>
      <div class="quantite-du-produit">Quantité:
      <span class="quantite-du-produit js-quantite-du-produit" data-id="${referencearticle.id}"> ${articlePanier.quantite}</span>
      <div class="contient-modificateur-quantite-produit">
      <span class="modifier-quantite js-modifier-quantite" data-id="${referencearticle.id}">Modifier</span>
      <input class="input-quantite-modifier invisible js-input-quantite-modifier" type="number" data-id="${referencearticle.id}">
      <span class="sauvegarde-quantite invisible js-sauvegarde-quantite" data-id="${referencearticle.id}">Sauvegarder</span>
      </div>
      <span class="soustraire-produit js-soustraire-produit" data-produit-id="${referencearticle.id}">Soustraire</span>
      </div>
      
  </div>
</div>

<div class="colonne-droite">
  <div class="option-de-livraison-texte">Choisir une option de livraison : </div>
  <div class="choix-option-livraison js-choix-option-livraison" data-id='${referencearticle.id}' data-value="${date_option_1}" data-prixoption="0" data-class="choix1">
    <input type="radio"  data-id='${referencearticle.id}' class="choix1 radio-option" name="name${referencearticle.id}"  data-prixoption=0  data-class="choix1" checked>
    <label for="choix">
      <div class="date-de-livraison">${date_option_1}</div>
      <div class="cout-de-livraison">Livraison-GRATUIT</div>
    </label>
  </div>
  
  <div class="choix-option-livraison js-choix-option-livraison" data-id='${referencearticle.id}' data-value="${date_option_2}" data-prixoption="499" data-class="choix2">
    <input type="radio" class="choix2 radio-option" data-id='${referencearticle.id}' name="name${referencearticle.id}"  data-prixoption=499 data-class="choix2">
    <label for="choix">
      <div class="date-de-livraison">${date_option_2}</div>
      <div class="cout-de-livraison">$4.99-Livraison</div>
    </label>
  </div>
  
  <div class="choix-option-livraison js-choix-option-livraison" data-id='${referencearticle.id}' data-value="${date_option_3}" data-prixoption="999" data-class="choix3">
    <input type="radio" class="choix3 radio-option" data-id='${referencearticle.id}' name="name${referencearticle.id}"  data-prixoption=999 data-class="choix3">
    <label for="choix">
      <div class="date-de-livraison">${date_option_3}</div>
      <div class="cout-de-livraison">$9.99-Livraison</div>
    </label>
  </div>
  
 </div>

</div>

</div>`;

document.querySelector(".js-produit-commandé").innerHTML += infoproduit;

});
quantite_changeur()
date_de_livraisonfc();
soustrait_panier();
nombre_article();


 function date_de_livraisonfc() {
   document.querySelectorAll(".js-choix-option-livraison").forEach((radio) => {
  radio.addEventListener("click", () => {
    document.querySelectorAll(".js-date-de-livraison").forEach((date) => {
      if(radio.dataset.id === date.dataset.id){
        date.innerText=radio.dataset.value;
        date.dataset.prixLivraison = radio.dataset.prixoption;
      }
    });
    document.querySelectorAll(".radio-option").forEach((boutton)=> {
      if( radio.dataset.id === boutton.dataset.id && radio.dataset.class === boutton.dataset.class){
        boutton.checked= true;
      };
    });
    mise_a_jour_caissse();
    enregistre_option()
  } )
});};





 function mise_a_jour_caissse() { 
  let prixtotal_article_encent=0;
let frais_de_Livraison_encent = 0;
let total_horsTaxe_encent = 0;
let taxe_encent = 0;
let total_encent = 0;
  panier.forEach((produit) =>{
  let prix_a_payer=0;
  listeProduit.forEach((produitliste) => {
    if (produit.idprod === produitliste.id) {
      prix_a_payer += produit.quantite * produitliste.prixencent;
    };
    
  })
  prixtotal_article_encent += prix_a_payer;
 
})
 document.querySelectorAll(".js-date-de-livraison").forEach((date) => {
   frais_de_Livraison_encent += Number(date.dataset.prixLivraison);
 });
  document.querySelector(".prix-total-article").innerText=`$${(prixtotal_article_encent * 0.01).toFixed(2)}`;
  document.querySelector(".frais-livraison").innerText= `$${(frais_de_Livraison_encent * 0.01).toFixed(2)}`;
  total_horsTaxe_encent = frais_de_Livraison_encent + prixtotal_article_encent;
  document.querySelector(".totale-hors-taxe").innerText= `$${(total_horsTaxe_encent * 0.01).toFixed(2)}`;
  taxe_encent = (total_horsTaxe_encent*0.1);
  document.querySelector(".taxe").innerText= `$${( taxe_encent* 0.01).toFixed(2)}`;
  total_encent = total_horsTaxe_encent+taxe_encent;
  document.querySelector(".total-prix-final").innerText= `$${(total_encent* 0.01).toFixed(2)}`;
};
update_radio();
mise_a_jour_caissse();


 function soustrait_panier() {
 document.querySelectorAll(".js-soustraire-produit").forEach((soustraireprod) => {
  soustraireprod.addEventListener("click", () => {
    let produit_id = soustraireprod.dataset.produitId;
    let newpanier = [];
    
     panier.forEach((produit) => {
   if (produit_id !== produit.idprod) {
     newpanier.push(produit);
   };
     });
     panier = newpanier;
    localStorage.setItem("panier", JSON.stringify(panier));
    document.querySelectorAll(`.js-table-produit`).forEach((table) => {
      let idproduit = table.dataset.tableProduit;
      if (idproduit === produit_id) {
        table.remove();
      };});
    nombre_article();
    mise_a_jour_caissse();
    enregistre_option();
    update_radio();
  })
  
});

};

function enregistre_option(){
  let registre=[];
  document.querySelectorAll(".js-date-de-livraison").forEach((date)=>{
    registre.push({
      id: date.dataset.id,
      prixLivrer: date.dataset.prixLivraison,
      unedate: date.innerText
    });
  })
  localStorage.setItem("registre", JSON.stringify(registre));
};
function update_radio(){
    document.querySelectorAll(".radio-option").forEach((radio)=>{
      registre.forEach((data)=> {
      if(data.id === radio.dataset.id && data.prixLivrer===radio.dataset.prixoption){
        radio.checked = true;
      };
    });
  });
  document.querySelectorAll(".js-date-de-livraison").forEach((date) => {
    registre.forEach((data)=> {
  if (date.dataset.id === data.id) {
    date.innerText = data.unedate;
    date.dataset.prixLivraison= data.prixLivrer;
  }
    });
});
};
enregistre_option();
document.querySelectorAll(".js-input-quantite-modifier").forEach((input)=>{ input.addEventListener("keydown",(event)=>{if(event.key==='Enter'){quantite_changeur(input.dataset.id);}});})
function quantite_changeur(id){
  document.querySelectorAll(".js-input-quantite-modifier").forEach((input)=>{
    if(id===input.dataset.id){
      panier.forEach((produit)=>{
        if(id===produit.idprod){
          produit.quantite=Number(input.value);
        };
      });
      document.querySelectorAll(".js-quantite-du-produit").forEach((quant)=>{
        if(quant.dataset.id===id){
          quant.innerText=input.value;
        }
      });
       localStorage.setItem("panier", JSON.stringify(panier));
  mise_a_jour_caissse();
   document.querySelectorAll(".js-input-quantite-modifier").forEach((input) => {
   if (id === input.dataset.id) {
     input.classList.add("invisible");
   };
 });
 document.querySelectorAll(".js-sauvegarde-quantite").forEach((input) => {
   if (id === input.dataset.id) {
     input.classList.add("invisible");
   };
 });
 document.querySelectorAll(".js-modifier-quantite").forEach((mod)=>{
   if (id === mod.dataset.id) {
  mod.classList.remove("invisible");
};
 });
    };
  });
 
};
document.querySelectorAll(".js-modifier-quantite").forEach((mod)=>{
  mod.addEventListener('click',()=>{veut_modifier_quantite(mod.dataset.id);mod.classList.add("invisible");}
  )
});
function veut_modifier_quantite(idduProd){
  document.querySelectorAll(".js-input-quantite-modifier").forEach((input)=>{
    if(idduProd === input.dataset.id){
     input.classList.remove("invisible");
    };
  });
  document.querySelectorAll(".js-sauvegarde-quantite").forEach((input) => {
  if (idduProd === input.dataset.id) {
    input.classList.remove("invisible");
  };
  input.addEventListener('click',()=>{quantite_changeur(input.dataset.id)});
});
};

 function savepanier() {
  localStorage.setItem("panier", JSON.stringify(panier));
};

function nombre_article() {
  let nombre = 0;
  panier.forEach((produit) => {
    nombre += 1;
  });
  document.querySelectorAll(".nombre-article").forEach((number) => {
    number.innerText = nombre;
  })
};

function verifie_date(la_date){
  if (la_date === 'Sunday'){
    if(la_date === date.add(1, 'days').format('dddd')){
    date_option_3 = date.add(2, 'days').format('dddd, D, MMMM');
  } else if (la_date === date.add(3, 'days').format('dddd')) {
  date_option_2 = date.add(6, 'days').format('dddd, D, MMMM');
} else if (la_date === date.add(7, 'days').format('dddd')) {
  date_option_1 = date.add(15, 'days').format('dddd, D, MMMM');
};
}else  if (la_date === 'Saturday'){
    if(la_date === date.add(1, 'days').format('dddd')){
    date_option_3 = date.add(3, 'days').format('dddd, D, MMMM');
  } else if (la_date === date.add(3, 'days').format('dddd')) {
  date_option_2 = date.add(7, 'days').format('dddd, D, MMMM');
} else if (la_date === date.add(7, 'days').format('dddd')) {
  date_option_1 = date.add(16, 'days').format('dddd, D, MMMM');
};
};
};

function placerLaCommande(){
  let commande= {
    date:date.format('dddd, D MMMM'),
    coûtTotal: document.querySelector(".total-prix-final").innerText,
    produits: []
  };
panier.forEach((prod)=>{
  registre.forEach((produi)=>{
    if(prod.idprod===produi.id){
      commande.produits.push({
        idprod: prod.idprod,
        dateDeLivraison: produi.unedate,
        quantite: prod.quantite
      })
    };
  });
});
localStorage.setItem("commande", JSON.stringify(commande));
window.location.href="../commande.html";
console.log(commande);
};

document.querySelector(".js-confirmeCommande").addEventListener("click", ()=>{placerLaCommande();})