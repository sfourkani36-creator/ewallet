
    const comptesUtilisateurs = [
  {
    nom:"Ali",
    email: "ali@gmail.com",
    password: "ali",
    compte:{
      numcompte:"789642",
      solde: 12500,
      devise:"MAD"
    },
    
    transaction: [{
      type: "-",
      name: "virement",
      date: "24/12/2025",
      amount: "2000"
    },{
      type: "+",
      name: "salaire",
      date: "1/12/2025",
      amount: "18000"
    },{
      type: "-",
      name: "virement",
      date: "31/12/2025",
      amount: "7000"
    }]
  },
  {
    nom:"Ghita",
    email: "ghita.r@outlook.fr",
    password: "password123",
    compte:{
      numcompte:"24545",
      solde: 90000,
      devise:"£"
    },
    transaction:[ {
      type: "+",
      name: "depot",
      date: "22/12/2025",
      amount: "1500"
    },{
      type: "+",
      name: "salaire",
      date: "1/12/2025",
      amount: "18000"
    },{
      type: "-",
      name: "virement",
      date: "31/12/2025",
      amount: "7000"
    }]
  },
  {
    nom:"Aya",
    email: "aya@yahoo.com",
    password: "secure_pass_45",
    compte:{
      numcompte:"29853",
      solde: 14040,
      devise:"$"
    },
    transaction: [{
      type: "-",
      name: "achat en ligne",
      date: "23/12/2025",
      amount: "450"
    },{
      type: "+",
      name: "salaire",
      date: "1/12/2025",
      amount: "18000"
    },{
      type: "-",
      name: "virement",
      date: "31/12/2025",
      amount: "7000"
    }]
  }
]; 
                 
function finduser(email,password){
    let user=null;
    user=comptesUtilisateurs.find(user=>user.email===email&&user.password===password);
    if(user){
        return user;
    }
}

function finduserBynumcompte(nom,num){
  let user=null;
    user=comptesUtilisateurs.find(user=>user.nom===nom&&user.compte.numcompte===num);
    if(user){
        return user;
    }
}
function creatTransaction(type,name,date,amount){
  let transaction={
    type:type,name:name,date:name,amount:name
  }
}


export {finduser};
export{finduserBynumcompte};