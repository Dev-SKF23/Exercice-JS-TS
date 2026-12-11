/*Qu'est ce que la recursivité?
c'est une technique de programmation dans laquelle une fonction s'appel elle meme pour resoudre un problème*/
//Exemple classique
function compter(): void{
    console.log("Bonjour"); 
}

//Maintenant imaginons une fonction recursive
function compter(): void{
    console.log("Bonjour"); 
    compter(); 
}

//Les deux elements indispensables pour une fonction recursive
/*1 CASO BASE (Cas de base)
C'est la condition qui permet d'arrêter les appels recursifs*/
/*2 CHIAMATA RICORSIVA (Appel recursif)*
C'est le moment où la fonction s'appel elle meme, generalement avec un problème plus petit*/

//Structure a retenir
function maFonction(parametre: number): number{

    //1 Cas de base
    if(condition){
        return resultat;
    }

    //Appel recursif
    return maFonction(parametre)
}

//EXEMPLE: compter jusqu'a 5
function compter(n: number): void{
    if(n>5){
        return;
    }
    console.log(n);

    compter(n+1);
}
compter(1)

//La structure a retenir
/*
1 Rcorsione
2 Caso base
3 Chiamata ricorsiva
4 Parametro
5 Return
6 Stack */

//Call Stack (Pile d'appels)
/*Quand une fonction s'appel elle-même, TS doit garder en 
memoire les appels precdentes pour savoir où reprendre son execution */
//EXEMPLE  
function compter(n: number): void{
    if(n>3){
        return
    }
    console.log("Debut: " + n);
    compter(n+1)
    console.log("Fin: " + n);
}
compter(1)
/*Resultat attendu
Début : 1
Début : 2
Début : 3
Fin : 3
Fin : 2
Fin : 1 */

//Fonction recursive qui calcule et retourne une valeur
//Exemple classique: factorielle
/*Le factorielle d'un nombre se calcule en multipliant
 ce nombre par tous les entiers positifs qui le precedent 
 par exemple 4!= 4x3x2x1=21*/
//voici le code
function factorielle(n: number): number{
    if(n===0){
        return 1 ;
    }
    return n * factorielle(n-1);
}
//regardons les deux parties importantes
//1 Les cas de base
if(n===0){
    return 1
} // quand n atteint 0, la fonction retourne 1 et arrête la recursion
//2 L'appel recursif
return n * factorielle(n - 1) // La fonction s'appel elle même avec un nombre inf de 1


//Autre cocept de comprehension de la recursivité
//Exemple de nombre triangulaire
function triangle(n: number): number{
    if(n==1)
        return 1;;
    else
        return n+ triangle(n-1).
}
/*Un nombre triangulaire represente le nombre de point necessaire pour former un triangle 
EXEMPLE 
T1= 1
T2= 1+2=3
T3= 1+2+3=6
T4=1+2+3+4=10 
Alors la grande idée du professeur: pour calculer un nombre triangulaire, 
on ajoute n au nombre triangulaire precedent (exemple T4= 4+T3)  */
//C'est precisement 
return n + triangle(n-1);
