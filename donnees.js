// =====================================================================
//  DONNÉES DU SITE : c'est le SEUL fichier à modifier pour remplir le site.
//
//  Pour ajouter un document :
//    1. Copiez le PDF dans le bon dossier :  pdf/td ,  pdf/dl  ou  pdf/dm
//    2. Ajoutez une ligne dans la liste correspondante ci-dessous, par exemple :
//
//       { titre: "TD 1 : Logique et raisonnements", fichier: "pdf/td/td01.pdf", corrige: "" },
//
//    - « corrige » : chemin du PDF du corrigé, ou "" s'il n'y en a pas encore.
//    - « date » (facultatif) : par exemple  date: "à rendre le 12/01/2027"
//    - N'oubliez pas la virgule à la fin de chaque ligne.
//    - Les noms de fichiers : sans espace ni accent (td01.pdf, dl03-corrige.pdf…).
// =====================================================================

const SITE = {
  titre: "Loubiha Maths – MPSI",
  sousTitre: "Travaux dirigés, devoirs libres et devoirs maison",
  professeur: "Pr. Mohammed LOUBIHA",
  lycee: "Lycée Mohammed V",
  annee: "2026 – 2027",
  // Logo de l'établissement (facultatif) : mettez l'image dans le dossier
  // « images » puis écrivez par exemple  logo: "images/logo.png"
  logo: "",
};

// Feuilles de travaux dirigés
const TD = [
  { titre: "TD 1 : Logique et raisonnements", fichier: "pdf/td/TD_1.pdf", corrige: "" },
];

// Devoirs libres
const DL = [
];

// Devoirs maison
const DM = [
];
