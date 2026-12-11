console.clear()

//Esercizio 0 

//Operazioni aritmetica
function somma (a: number, b: number): number{
    if(b === 0){
        /*b choisi comme condition dans le caso base parce que la conditon 
        est que +1 soit ajouter a a et 1 soit retirer à b alors pour que la 
        fonction s'arrête "soit pour que le caso base soit verifier b doit 
        atteindre 0 donc "*/
        
        return a
    }
    return somma((a+1), (b-1))
    /*dans cette appel recursive pas besoin de mettre un "+" entre les deux
    parce qu'on s'attend a deux parametre separer */
}
console.log(somma(3, 5))//8


//Esercizio 1
function prodotto(a: number, b: number): number {
    if (b === 0) {
        return 0;
    }

    if (b % 2 === 0) {
        let risultato: number = prodotto(a, b / 2);
        return risultato + risultato;
    } else {
        let risultato: number = prodotto(a, (b - 1) / 2);
        return risultato + risultato + a;
    }
}

console.log(prodotto(3, 10)); // 30
console.log(prodotto(3, 5));  // 15
console.log(prodotto(2, 4));  // 8

//-------------------------o-------------------------
//OPPURE
function prodotto(a: number, b: number): number {
    if (b === 0) {
        return 0;
    }

    if (b % 2 === 0) {
        return prodotto(a + a, b / 2);
    }

    return a + prodotto(a + a, (b - 1) / 2);
}

console.log(prodotto(3, 10)); // 30