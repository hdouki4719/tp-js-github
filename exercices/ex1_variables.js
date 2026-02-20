function infosEtudiant(nom, note)
{
    if( note>=10) {
        return nom + ":" + note + "/20-> Admis";
    } else {
        return nom + ":" + note + "/20 -> Ajourné";
    }
}
console.log(infosEtudiant("Hajar", 18));
console.log(infosEtudiant("mohammed", 9));
console.log(infosEtudiant("Salma", 12));



