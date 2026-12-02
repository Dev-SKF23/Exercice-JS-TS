//CONCEPTS ESSENTIELS

//come rappresentare un insieme in ts? 
// prima di tutto un insieme è una collezione di elementi distinti e non ordinati
//insiemi in ts esempi

let A: StringSet = {}; // insieme vuoto
let B: StringSet= {mela: true, banana: true}; // inserimento inziale
A['pera'] = true; // inserimento elemento  soit ajoute un element a l'ensemble mentionné
console.log('mela' in B) // true


//Autre exemple 
let A: StringSet = {
    mela: true,
    pera: true, 
    banana: true
}
//pour ajouter un element 
A['arancia']= true /* alors le nouveau element arancia vas s'ajouter
 a l'ensemble A et il ce qui fait qu'il contient desormais 4 elements*/

 //Verifier si un element existe 
 console.log('mela' in A) //true car i existe dans l'ensemble A
 // on fait appel a l'element pour voir s'il existe dans l'ensemble


 let B: StringSet = {
    mela: true, 
    banana: true
 }; 
 // si nous fesons appel a un element random
 console.log('kiwi' in B) //false
 // le resultat sera false car kiwi n'est pas un element de l'ensemble B 

 //Pour supprimer un element 
 B['mela']= false; // en realité la clé mela existe toujours donc
 console.log('mela' in B); //true
 //Alors pour reelement supprimer un element on utilise delet
 delete object.property
 delete object['property']
 // ce qui nous donne donc 
 delete B['mela']
 //A present
 console.log('mela' in B);  // false

// A retenir 
B['mela']= false    //la clé existe toujours
delete B['mela']    // la clé est supprimée de l'objet


//Petite sim 
let A: StingSet= {
    pomme: true, 
    orange: true
}; 
delete A['pomme']; 
console.log('pomme' in A); 
// le programmme affichera false parce que l'element pomme est supp de l'objet/ensemble




//LES OPERATIONS SUR LES ENSEMBLES (Operazioni)
//Dans le cours nous n'avons que 8 operation 
function inserisci(insieme: StringSet, elemento: string): void// Ajouter un element
function elimina(insieme: StringSet, elemento: string): void//Supprimer un element
function appartiene(insieme: StringSet, elemento: string): boolean//Verifier si un element appartient a l'ensemble 
function union(A: StringSet, B: StringSet): StringSet//Reunir deux ensemble
function intersezione(A: StringSet, B: StringSet): StringSet//Garder les elements communs
function differenza(A: StringSet, B: StringSet): StringSet//Garder les elements de A qui ne sont pas dans B
function sottoinsieme(A: StringSet, B: StringSet): boolean//Verifier si A est inclus dans B
function uguali(A: StringSet, B: StringSet): boolean//Verifier si deux ensembles sont egaux

//1 inserisci (Ajouter un élément)
function inserisci(insieme: StringSet, elemento: string): void// Ajouter un element
/*
insieme: l'ensemble a modifier
elemnto: l'element a ajouter
void: la fonction ne renvoie aucune valeur */
//Exemple
let A: StringSet= {
    mela: true,
    pera: true
}; 
inserisci(A, "banana"); //Après l'appel, A contient {mela, pera, banana}

//2 elimina (supprimer un élément)
function elimina(insieme: StringSet, elemento: string): void//Supprimer un element
//Exemple
elimina(A,"mela");//Apres appel A contient {pera, banana}

//3 Appartiene (verifier l'appartenance)
function appartiene(insieme: StringSet, elemento: string): boolean//Verifier si un element appartient a l'ensemble 
/*insieme: l'ensemble a verifier
elemento: l'élément recherché
boolean: renvoie true or false */
//Exemple
let A: StringSet= {
    mela: true, 
    pera: true
}; 
console.log(appartiene(A, "mela")); //true
console.log(appartiene(A, "banana"))//false
// une implementation possible
function appartiene(insiemi: StringSet, elemnto: string): boolean{
    return elemento in insiemi;
}

//4 unione (l'union de deux ensembles)
function union(A: StringSet, B: StringSet): StringSet//Reunir deux ensemble
/*Attention a une difference
inserisce modifie un ensemble existant
unione crée et renvoie un nouvel ensemble 
les ensembles A et B restent inchangés*/
/*Exemple
A= {chat, chien}
B= {chien, cheval}
Alors union nous donne 3 elements qui sont {chien, chat, cheval}
 */

//5 intersezione (l'instersection)
function intersezione(A: StringSet, B: StringSet): StringSet//Garder les elements communs
//elle consiste a recupere uniquement les elements qui sont presents dans les deux ensembles 
/*Exemple
A= {pomme, banane, orange}
B= {orange, kiwi, pomme}
Alors l'intersection nous donne 2 elements qui sont {pomme, orange}
*/

//6 differenza (difference)
function differenza(A: StringSet, B: StringSet): StringSet//Garder les elements de A qui ne sont pas dans B
//elle nous renvie les elements de A, mais pas dans B
/*Exemple
A= {pomme, banane, orange}
B= {orange, kiwi, pomme}
Alors la diff A\B nous  donne un element qui est {banane}
*/

//7 sottoinsieme (le sous-ensemble)
function sottoinsieme(A: StringSet, B: StringSet): boolean//Verifier si A est inclus dans B
//A est un sous ensemble de B si tous les éléments de A sont également présent dans B soit A inclu ou egale a B
/*Exemple
A= {pomme, banane}
B= {pomme, banane, orange}
sottoinsieme (A,B) renvoie true car tous les elements de A sont dans B
sottoinsieme (B,A) renvoie false car orange n'est pas dans A
*/

//8 uguali(l'egaité de deux ensembles)
function uguali(A: StringSet, B: StringSet): boolean//Verifier si deux ensembles sont egaux
/*Exemple
A = {chat, chien, lapin}
B = {lapin, chat, chien}
Uguali (A,B) renvoie true

en revanche 
A = {chat, chien}
B = {chat, chien, lapin}
Uguali(A,B) renvoie false
 */


//MULTI-INSIEMI
//Un insieme classique ne conserve pas les repetitions. Un mulit-insieme, lui, conserve le nombre d'occurences de chaque élément
//Exemple
let M: StringMultiSet= {
    rosso: 2, 
    verde: 1
}; //cela signifie que rosso apparait 2 fois et verde 1 fois 
//Dans un ensemble classique, on avait
type StringSet = {[element: string]: boolean};
//Dans un multi-insieme, on remplace boolean par number, car on doit stocker le nombre d'occurence
type StringMultiSet = {[element: string]: number};
/*Exemple
let M: StringMultiSet= {
    mela: 3,
    pera: 2,
    banana: 1
}; 
la multiplicité doit toujours etre sup ou egal a 1. Si elle devient 0, on supprime la propriété avec delete*/