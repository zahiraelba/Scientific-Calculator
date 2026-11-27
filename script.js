//  Variables 
let expression = "";
let modeAngle = "DEG";
const affichage = document.getElementById("affichage");
const historique = document.getElementById("historique");
const boutonMode = document.getElementById("btn-mode");
//  Affichage 
function mettreAJour() {
    if (expression === "") {
        affichage.textContent = "0";
    } else {
        affichage.textContent = expression;
    }
}
//  Actions 

function ajouter(valeur) {
    expression = expression + valeur;
    mettreAJour();
}

function effacer() {
    expression = expression.slice(0, -1);
    mettreAJour();
}
function toutEffacer() {
    expression = "";
    historique.textContent = "";
    mettreAJour();
}
function changerMode() {
    if (modeAngle === "DEG") {
        modeAngle = "RAD";
    } else {
        modeAngle = "DEG";
    }

    boutonMode.textContent = modeAngle;
}
//  Fonctions scientifiques 

function sin(x) {
    if (modeAngle === "DEG") {
        x = x * Math.PI / 180;
    }
    return Math.sin(x);
}

function cos(x) {
    if (modeAngle === "DEG") {
        x = x * Math.PI / 180;
    }
    return Math.cos(x);
}

function tan(x) {
    if (modeAngle === "DEG") {
        x = x * Math.PI / 180;
    }
    return Math.tan(x);
}

function log(x) {
    return Math.log10(x);
}

function ln(x) {
    return Math.log(x);
}
//  Factorielle

function factorielle(n) {
    let resultat = 1;

    if (n < 0 || n % 1 !== 0) {
        return NaN;
    }

    for (let i = 1; i <= n; i++) {
        resultat = resultat * i;
    }

    return resultat;
}

// Calcul 
function calculer() {
    if (expression === "") {
        return;
    }
    try {
        let code = expression;

        code = code.replaceAll("e", "Math.E");
        code = code.replaceAll("π", "Math.PI");
        code = code.replaceAll("^", "**");
        code = code.replaceAll("√(", "Math.sqrt(");
        code = code.replaceAll("%", "/100");
        code = code.replace(/(\d+)!/g, "factorielle($1)");

        let resultat = eval(code);

        if (isNaN(resultat) || !isFinite(resultat)) {
            throw "Erreur";
        }

        // arrondi : cos(π/2) donne 0 au lieu de 6.12e-17
        resultat = Math.round(resultat * 1e10) / 1e10;

        historique.textContent = expression + " =";

        expression = resultat.toString();
        mettreAJour();

    } catch (erreur) {
        affichage.textContent = "Erreur";
        expression = "";
    }
}
 
// Clavier

document.addEventListener("keydown", function(event) {

    let touche = event.key;

    if ("0123456789+-*/().".includes(touche)) {
        ajouter(touche);
    }

    else if (touche === "Enter") {
        event.preventDefault();
        calculer();
    }

    else if (touche === "Backspace") {
        effacer();
    }

    else if (touche === "Escape") {
        toutEffacer();
    }

});

