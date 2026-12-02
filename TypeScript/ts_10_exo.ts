/*console.clear()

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
console.log("trovaMinimo")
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
console.log("contamaggiore")
function contamaggiore(arr: number[], threshold: number): number{
    let somma: number= 0
    for(let i = 0; i<arr.length; i++){
        if(arr[i]>threshold){
            somma= somma+1
        }
    }
    return somma
}

console.log(contamaggiore([4, 8, 2, 10], 5))
console.log(contamaggiore([1, 2, 3], 3))


//ES5 replace
console.log("replace")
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
console.log("tuttiPositivi")
function tuttiPositivi(a: number[]): boolean{
    for(let i: number= 0; i<a.length; i++){
        if(a[i]<=0){
            return false
        }
    }
    return true
}


//ES7 Scope
console.log("Scope")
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

//ES10 primoDellaClasse
/*type Studente= {
    nome: string; 
    matricola: number; 
    voti: number[]; 
}

function media(voti: number[]):number{
    if(voti.length === 0){
        return 0
    }
    let somma: number= 0
    for(let i: number= 0; i<voti.length; i++){
        somma= somma + voti[i]
    }
    return somma/voti.length
}

function primoDellaClasse(studenti: Studente[]): Studente{
    let migliore: Studente= studenti[0]
    let mediaMigliore: number = media(migliore.voti)

    for(let i: number= 1; i<studenti.length;i++){
       let mediaCorrente: number = media(studenti[i].voti)
       if (mediaCorrente>mediaMigliore){
        migliore= studenti[i]
        mediaMigliore= mediaCorrente
       }
    }
    return migliore
}

let studente: Studente[]= [
    {nome: "Mario", matricola: 537847, voti: [20, 28]},
    {nome: "Paola", matricola: 537857, voti: [18, 18]}, 
    {nome: "Andrea", matricola: 537483, voti: [20, 18]},
    {nome: "Luca", matricola: 537948, voti:[]}
]
console.log(primoDellaClasse(studente))*/

