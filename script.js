// Variables
let expression = "";
let modeAngle = "DEG";
let memoire = 0;
let dernierResultat = 0;

const affichage = document.getElementById("affichage");
const historique = document.getElementById("historique");
const boutonMode = document.getElementById("btn-mode");

// Affichage
function mettreAJour() {
    if (expression === "") {
        affichage.textContent = "0";
    } else {
        affichage.textContent = expression;
    }
}

// Ajouter
function ajouter(valeur) {
    expression = expression + valeur;
    mettreAJour();
}

// Effacer
function effacer() {
    expression = expression.slice(0, -1);
    mettreAJour();
}

// Tout effacer
function toutEffacer() {
    expression = "";
    historique.textContent = "";
    mettreAJour();
}

// Changer DEG / RAD
function changerMode() {
    if (modeAngle === "DEG") {
        modeAngle = "RAD";
    } else {
        modeAngle = "DEG";
    }

    boutonMode.textContent = modeAngle;
}

// Sinus
function sin(x) {
    if (modeAngle === "DEG") {
        x = x * Math.PI / 180;
    }
    return Math.sin(x);
}

// Cosinus
function cos(x) {
    if (modeAngle === "DEG") {
        x = x * Math.PI / 180;
    }
    return Math.cos(x);
}

// Tangente
function tan(x) {
    if (modeAngle === "DEG") {
        x = x * Math.PI / 180;
    }
    return Math.tan(x);
}

// Logarithmes
function log(x) {
    return Math.log10(x);
}

function ln(x) {
    return Math.log(x);
}

// Racine carrée
function racine(x) {
    return Math.sqrt(x);
}

// Racine cubique
function racineCubique(x) {
    return Math.cbrt(x);
}

// Factorielle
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

        code = code.replaceAll("π", "Math.PI");
        code = code.replaceAll("e", "Math.E");
        code = code.replaceAll("^", "**");
        code = code.replaceAll("√(", "racine(");
        code = code.replaceAll("∛(", "racineCubique(");
        code = code.replace(/(\d+)!/g, "factorielle($1)");

        let resultat = Function(
            "sin", "cos", "tan", "log", "ln",
            "racine", "racineCubique", "factorielle",
            "return " + code
        )(
            sin, cos, tan, log, ln,
            racine, racineCubique, factorielle
        );

        if (isNaN(resultat) || !isFinite(resultat)) {
            throw "Erreur";
        }

        resultat = Math.round(resultat * 10000000000) / 10000000000;

        historique.textContent = expression + " =";

        dernierResultat = resultat;
        expression = resultat.toString();

        mettreAJour();

    } catch (erreur) {
        affichage.textContent = "Erreur";
        expression = "";
    }
}
// Changer le thème
function changerTheme() {
    document.body.classList.toggle("dark");

    let bouton = document.getElementById("theme-btn");

    if (document.body.classList.contains("dark")) {
        bouton.textContent = "☀️";
    } else {
        bouton.textContent = "🌙";
    }
}
// Mémoire
function memoireCalcul(action) {
    if (action === "MC") {
        memoire = 0;
    }
    if (action === "MR") {
        expression = memoire.toString();
        mettreAJour();
    }
    if (action === "M+") {
        memoire = memoire + Number(expression);
    }
    if (action === "M-") {
        memoire = memoire - Number(expression);
    }
}
// Signe + / -
function changerSigne() {
    if (expression !== "") {
        expression = "-" + expression;
        mettreAJour();
    }
}
// Réponse précédente
function utiliserAns() {
    ajouter(dernierResultat);
}
// Historique
function viderHistorique() {
    document.getElementById("liste-historique").innerHTML = "";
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