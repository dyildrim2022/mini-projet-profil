
//changer le nom
function changerNom(){
    let nom = document.getElementById("nom");
    nom.textContent="Développeuse Web";
}

//changer la couleur
function changerCouleur(){
    let carte = document.querySelector(".card");
    carte.style.backgroundColor="lightgreen";
}

//ajouter une compétence
function ajouterCompetence(){
    let li = document.createElement("li");
    li.textContent="JavaScript";
    document.getElementById("competences").appendChild(li);
}

//Bonus afficher / cacher description
function cacherDescription(){
    let description = document.getElementById("description");
    if(description.style.display === "none"){
        description.style.display = "blok";
    }else{
        description.style.display = "none";
    }
}