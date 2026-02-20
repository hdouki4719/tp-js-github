
// Créer le tableau
let notes = [12, 8, 15, 10, 7];

//  Calculer la moyenne
let somme = 0;
for (let i = 0; i < notes.length; i++) {
  somme += notes[i];
}
let moyenne = somme / notes.length;

//  Trouver la meilleure note
let meilleureNote = notes[0];
for (let i = 1; i < notes.length; i++) {
  if (notes[i] > meilleureNote) {
    meilleureNote = notes[i];
  }
}

// Compter le nombre de notes ≥ 10
let nbNotesSup10 = 0;
for (let i = 0; i < notes.length; i++) {
  if (notes[i] >= 10) {
    nbNotesSup10++;
  }
}

// 5. Afficher le résumé
console.log("Résumé des notes :");
console.log("Notes :", notes);
console.log("Moyenne :", moyenne);
console.log("Meilleure note :", meilleureNote);
console.log("Nombre de notes ≥ 10 :", nbNotesSup10);
