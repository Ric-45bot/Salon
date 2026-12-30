let Rendevous = JSON.parse(localStorage.getItem("Rendevous")) || [];
let form = document.getElementById("formRendevous");
if (form) {
    

document.getElementById("formRendevous") 
.addEventListener("submit", function(event) {    
    event.preventDefault();    
    let nom = document.getElementById("nom").value;    
    let telephone = document.getElementById("telephone").value;    
    let service = document.getElementById("service").value;
    let date = document.getElementById("date").value;
    let heur = document.getElementById("heur").value;    
    if (nom === "" || telephone === "" || service === "" || date ==="" || heur ==="") {        
        alert("Veuillez remplir tous les champs.");        
        return;    }    
        let nouvelRendevous = {        
            nom: nom,        
            telephone: telephone,        
            service: service,
            date : date ,
            heur : heur };    
            Rendevous.push(nouvelRendevous);
            localStorage.setItem("Rendevous",JSON.stringify(Rendevous));
            aficherRendevous() ;   
            document.getElementById("formRendevous").reset();
            
        });
    }
       
        function aficherRendevous() {
let liste=document.getElementById("listeRendevous")
if (!liste) return;
liste.innerHTML= "";
Rendevous.forEach(function(rendevous , index) {
    liste.innerHTML +=`
    <tr>
    <td> ${rendevous.nom}</td>
    <td> ${rendevous.telephone}</td>
    <td> ${rendevous.service}</td>
    <td> ${rendevous.date}</td>
    <td> ${rendevous.heur}</td>
    <td class="z">
     <button id= "trois" onclick="modifierRendevous(${index})">Modifier </button>
     <button id= "trois" onclick="supprimerRendevous(${index})">Supprimer </button>
     </td>
    </tr>
    `;
    
})
 } aficherRendevous();



 function modifierRendevous(index) {
    let nouveauNom = prompt("Entrez le nouveau nom :"); 
    let nouveauTel = prompt("Entrez le nouveau Tel :"); 
    let nouveauService = prompt("Entrez le nouveau service :"); 
    let nouveauDate = prompt("Entrez le nouveau Date :"); 
    let nouveauHeur = prompt("Entrez le nouveau Heur :"); 
    if (nouveauNom !== null && nouveauNom.trim() !== "") {        
        Rendevous[index].nom = nouveauNom;}   
    if (nouveauTel !== null && nouveauTel.trim() !== "") {        
        Rendevous[index].telephone = nouveauTel;} 
    if (nouveauService !== null && nouveauService.trim() !== "") {        
        Rendevous[index].service = nouveauService;}
    if (nouveauDate !== null && nouveauDate.trim() !== "") {        
        Rendevous[index].date = nouveauDate;}    
    if (nouveauHeur !== null && nouveauHeur.trim() !== "") {        
        Rendevous[index].heur = nouveauHeur;}
        aficherRendevous();       
};


function supprimerRendevous(index) {
let confirmation=confirm("voulez-vous supprimer cet rendez-vous?");
    if (confirmation) {
        Rendevous.splice(index ,1)
        localStorage.setItem("Rendevous" , JSON.stringify(Rendevous));
    aficherRendevous();
    }
};