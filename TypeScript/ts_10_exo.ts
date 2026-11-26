console.clear()

// ES1 contaPari
console.log("contaPari")

function contaPari(a: number[]): number{
    let sommaPari: number=0; 
    for(let i= 0; i< a.length; i++){
        if(a[i]%2===0){
            sommaPari= sommaPari+ 1
        }
    }
    return sommaPari
}
console.log(contaPari([2, 4, 6, 8, 10]))
console.log(contaPari([13, 4, 14]))
console.log(contaPari([])) 
 

//ES2 sommaPositivi
console.log("sommaPositivi")
function sommaPositivi(a: number[]): number{
    let somma: number= 0; 
    for(let i= 0; i<a.length; i++){
        if(a[i]>0){
            somma = somma + a[i]
        }
    }
    return somma
}

console.log(sommaPositivi([3, -2, 5, -1, 4]));
console.log(sommaPositivi([-3, -5]));


//ES3 trovaMinimo
function trovaMinimo(a: number[]): number{
    let min: number= a[0]
    for(let i= 0; i<a.length; i++){
        if(min>a[i]){
            min= a[i]
        }
        
    }
    return min
}
console.log(trovaMinimo([8, 3, 11, 2, 7]))
console.log(trovaMinimo([5, 5, 5]))


//ES4 contamaggiore
function contamaggioredi(arr: number[], threshold: number): number{
    let somma: number= 0
    for(let i = 0; i<arr.length; i++){
        if(arr[i]>threshold){
            somma= somma+1
        }
    }
    return somma
}

console.log(contamaggioredi([4, 8, 2, 10], 5))
console.log(contamaggioredi([1, 2, 3], 3))


//ES5 replace
function replace(arr: number[], target: number, replacement:number): number[]{
    for(let i= 0; i<arr.length; i++){
        if(arr[i]=== target){
            arr[i]=replacement 
        }
    }
    return arr
}
console.log(replace([5, 3, 5, 8], 5, 1))


//ES6 tuttiPositivi 
function tuttiPositivi(a: number[]): boolean{
    for(let i: number= 0; i<a.length; i++){
        if(a[i]<=0){
            return false
        }
    }
    return true
}


//ES7 Scope
let punti: number= 5; 

if(punti > 0){
    let punti: number= 10; 
    console.log(punti); 
}

console.log(punti); 


//ES8 creaStudente/ES9 contaIscritti
console.log("creaStudente")
type Studente= {
    nome: string; 
    eta: number; 
    iscritto: boolean; 
}

function contaIscritti(studenti: Studente[]): number{
let conta: number= 0
    for(let i: number= 0; i<studenti.length; i++){
        if(studenti[i].iscritto=== true){
            conta= conta+1
        }
    }
    return conta
}

let studente: Studente[]= [{
    nome: "Mario",
    eta: 20,
    iscritto :true
}, 
{
    nome: "Paola", 
    eta: 19,
    iscritto: true
}, 
{
    nome: "Andrea", 
    eta: 22, 
    iscritto: false
}
];

console.log(contaIscritti(studente))