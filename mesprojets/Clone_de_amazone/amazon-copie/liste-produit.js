class Produit {
  image;
  nom;
  evaluation;
  prixencent;
  id;
  constructor(details){
    this.image=details.image;
this.nom=details.nom;
this.evaluation=details.evaluation;
this.prixencent=details.prixencent;
this.id=details.id;
  };
  extraInfoHtml() {
  return ``;
};
};

class vetement extends Produit {
  lienDescription;
  constructor(details){
    super(details);
    this.lienDescription = details.lienDescription;
  };
  extraInfoHtml(){
    return `<a href="${this.lienDescription}" target ="_blank">Description</a>`;
  };
};
 export const listeProduit = [
  {
    image: "🧦",
  nom: "Trés étranges chaussettes",
  evaluation: {
    etoiles: "⭐⭐⭐⭐",
    avis: "76",
  },
  type: "vetement",
  lienDescription: "description.com",
  prixencent: 1090,
  id: "1a"
  },
  {
  image:"🍵",
  nom: "Thè vert",
  evaluation: {
    etoiles: "⭐⭐⭐⭐⭐",
    avis: "245",
  },
  prixencent: 1090,
  id: "2a"
}
  ,
  {
  image: "🏀",
  nom: "Ballon de basket",
  evaluation: {
    etoiles:"⭐⭐⭐",
    avis:67245,
  },
  prixencent:2395,
  id: "3a"
},

{
  image:"🥾",
  nom: "Bottes",
  evaluation: {
    etoiles: "⭐⭐⭐⭐",
    avis:57,
  },
  type: "vetement",
  lienDescription: "description.com",
  prixencent:3067,
  id: "4a"
},{
  image:"🌄",
  nom: "Tableau: Art coucher du soleil en montgne",
  evaluation: {
    etoiles: "⭐⭐⭐⭐⭐",
    avis: "25",
  },
  prixencent: 5065,
  id: "5a"
}
  ,{
  image:"📱",
  nom: "Iphone 20 pro",
  evaluation: {
    etoiles: "⭐",
    avis: "1654",
  },
  prixencent: 165045,
  id: "6a"
}
  ,{
  image:"👔",
  nom: "Chemisier avec cravate",
  evaluation: {
    etoiles: "⭐⭐",
    avis: "5",
  },
  type: "vetement",
  lienDescription: "description.com",
  prixencent: 10950,
  id: "7a"
}
  ,{
  image:"🧸",
  nom: "Ours en peluche",
  evaluation: {
    etoiles: "⭐⭐⭐⭐",
    avis: "36",
  },
  prixencent: 4590,
  id: "8a"
}
  ,{
  image:"⌨️",
  nom: "Clavier sans fils",
  evaluation: {
    etoiles: "⭐⭐⭐",
    avis: "478",
  },
  prixencent: 10975,
  id: "9a"
}
  ,{
  image:"🧤",
  nom: "Gang en cotton",
  evaluation: {
    etoiles: "⭐⭐⭐",
    avis: "5",
  },
  prixencent: 695,
  id: "10a"
}
  ,{
  image:"🩳",
  nom: "Short Tropical",
  evaluation: {
    etoiles: "⭐⭐⭐⭐",
    avis: "248",
  },
  type: "vetement",
  lienDescription: "description.com",
  prixencent: 3565,
  id: "11a"
}
  ,{
  image:"🪥",
  nom: "Brosse à dents pour enfants",
  evaluation: {
    etoiles: "⭐⭐⭐",
    avis: "27",
  },

  prixencent: 775,
  id: "12a"
}
  ,{
  image:"📓",
  nom: "Bloc note noire",
  evaluation: {
    etoiles: "⭐⭐⭐⭐",
    avis: "25",
  },
  prixencent: 1065,
  id: "13a"
}
  ,{
  image:"🖨️",
  nom: "Imprimante dernier crit",
  evaluation: {
    etoiles: "⭐⭐⭐⭐⭐",
    avis: "3",
  },
  prixencent: 36595,
  id: "14a"
}
  ,{
  image:"👒",
  nom: "Chapeau de paille pour femme",
  evaluation: {
    etoiles: "⭐⭐⭐⭐",
    avis: "72",
  },
  type: "vetement",
  lienDescription: "description.com",
  prixencent: 7590,
  id: "15a"
}
  ,{
  image:"🎒",
  nom: "Cartable de petite taille",
  evaluation: {
    etoiles: "⭐⭐",
    avis: "95",
  },
  prixencent: 4505,
  id: "16a"
}
  ,{
  image:"🕶️",
  nom: "Lunette de soleil",
  evaluation: {
    etoiles: "⭐⭐⭐⭐⭐",
    avis: "4567",
  },
  type: "vetement",
  lienDescription: "description.com",
  prixencent: 755,
  id: "17a"
}
  ,{
  image:"🔦",
  nom: "Lampe torche",
  evaluation: {
    etoiles: "⭐",
    avis: "6",
  },
  prixencent: 385,
  id: "18a"
}
  ,{
  image:"🧻",
  nom: "Papiers toilettes Premium",
  evaluation: {
    etoiles: "⭐⭐⭐⭐",
    avis: "3654",
  },
  prixencent: 1200,
  id: "18a"
}
  ,{
  image:"👢",
  nom: "Bottes pour femme",
  evaluation: {
    etoiles: "⭐⭐⭐⭐",
    avis: "586",
  },
  type: "vetement",
  lienDescription: "description.com",
  prixencent: 13685,
  id: "19a"
}
  ,{
  image:"🏺",
  nom: "Vase pour plante",
  evaluation: {
    etoiles: "⭐⭐⭐",
    avis: "56",
  },
  prixencent: 2345,
  id: "20a"
}
].map((details)=>{
  if(details.type === "vetement") {
    return new vetement(details);
  } else {
  return new Produit(details);};
}); 