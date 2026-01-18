const inputmail=document.getElementById("mail");
const inputpassword=document.getElementById("password");
const btnlogin=document.getElementById("submitbtn");
const btnview=document.getElementById("display");
const result=document.getElementById("result");
btnlogin.addEventListener("click",handlelogin);
let user=null;
function handlelogin(){
    const mail=inputmail.value;
    const pass=inputpassword.value;
    if(!mail || !pass){
        result.textContent="Veuillez remplir tous les champs";
        result.style.color="red";
        return;
    }
    
    fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: mail, password: pass })
    })
    .then(response => response.json())
    .then(data => {
        if(data.user){
            result.textContent="Succés";
            result.style.color="green";
            
            setTimeout(()=>window.location.href="/src/view/dashboard.html",1000);
            
            sessionStorage.setItem("currentuser",JSON.stringify(data.user));
        } else {
            result.textContent=data.message || "email ou mot de passe incorrect";
            result.style.color="red";
        }
    })
    .catch(error => {
        console.error('Error:', error);
        result.textContent="Erreur de connexion au serveur";
        result.style.color="red";
    });
}



btnview.onclick=function(){
    if(inputpassword.getAttribute("type")=="password")
    inputpassword.setAttribute("type","text");
    else
        inputpassword.setAttribute("type","password");

}