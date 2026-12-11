//Recursion

//compter
console.clear()
function compter(n: number): void{
    if(n>3) return; //Caso base
    console.log("Debut", n) 
    compter(n+1)
    console.log("Fin", n)
}
compter(1)

//Ex1
//second exemple de compter avec condition n>5
// Alors la conditino est que si n est sup a 5 alors la fonction s'arrête c'est ça la logique
function compteur(n: number): void{
    if(n>5) return; //caso base
    console.log(n)
    compteur(n+1)
}
compteur(1)
/*Dans ce exemple la condtion c'est que dès que n est sup a 5 alors la focntion 
s'arrête et retourne le void vu que le notre compter debut par 1 comme declarer a compteur(1)
et qu'il augmente de 1 a chaque passage alors logiquement elle s'arrete quand compteur atteint 
compteur(4) parce que le compteur 5 ne respecte pas la conditon alors elle n'est pas verifier */


//Ex2
function compteRebours(n: number): void{
    if(n==0)return; //caso base

    console.log(n); 
    compteRebours(n-1); 
}
compteRebours(10)
/*Dans notre exemple ci la condition c'est que dès que le compteRebours atteint 0 soit n==0
alors la la fonction s'arrête et dans notre code il s'agit d'une decrementation car le programme mentionne 
le fait que 1 soit retirer a chaque passage soit compteRebours(n-1) du coup ce qu'il faut 
c'est d'attribuer un nombre n a compterRebours(n) et dans notre programme nous avons pris l'exemple de 
compteRebours(10) ce qui eux dire que a chaque passage il decremente de -1 jusqu'a ce qu'il n'atteigne 
à comme le mentionne le caso baso et là la fonction s'arrête  */


//Ex3 Calculer une factorielle 
function factorielle (n: number): number{
    if(n === 1) return 1;//caso base

    return n * factorielle(n-1);
}
factorielle(4)
/*Dans ce exemple la fonction diminue au n soit il le diminue de 1 comme c'est ecrit dans le programme d'où nous 
avons le return n * factorielle(n-1) soit ce qui signifie que tant la condition if est respecter alors 
la fonction ne s'arrête pas et là c'est le deuxième reteurn qui entre en vigueur ce qui signifie que n 
est multiplié par n-1 jusqu'a ce que la valeur de n ne donne zero*/


//Autre concept pour comprendre les fonction recursive
//Les nombre triangulaires
/*Un nombre triangulaire correspond à la somme des nombres entiers de 1 jusqu'a n
par exemple T(4)= 1+2+3+4=10 
On peut donc construire cette somme progressivement avec une formule T(n)= n+T(n-1) */
//Traduction en TS
function triangle(n: number): number{
    if(n === 1){
        return 1; 
    }
    return n + triangle(n-1);
}
console.log(triangle(4))


//Autre exemple classique (La succession de Fibonacci)
/*La succession de Fibonacci est une suite de nombres dans laquelle 
chaque nouveau nombre est obtenu en additionnant les deux nombres précédents 
0 + 1 = 1
1 + 1 = 2
1 + 2 = 3
2 + 3 = 5
3 + 5 = 8
Nous pouvons construire une formule du genre F(n)= F(n-1)+F(n-2) */
function fibonacci(n: number): number{
    if(n === 0){
        return 0; 
    }
    if(n === 0){
        return 1
    }
    return fibonacci(n-1) + fibonacci(n-2)
}

//Dernier aspect interessant de Fibonacci: (albero delle chiamate ricorsive)
//Reprenons a nouveau notre exemple de fibonacci 
function fibonacci(n: number): number{
    if(n === 0) return 0; 
    if(n === 1) return 1; 

    return fibonacci(n-1) + fibonacci(n-2)
}            