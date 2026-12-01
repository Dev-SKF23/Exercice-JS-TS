//sommaVoti

/*console.clear()

type Studente={
    nome: string;
    voti: number[];
}

function sommaVoti(s: Studente): number{
    if(s.voti.length === 0 ){
        return 0
    }
    let somma: number= 0; 
    for (let i: number= 0; i< s.voti.length; i++){
        somma= somma+ s.voti[i]
    }
    return somma
}


//media
function media(s: Studente): number{
    if(s.voti.length===0){
        return 0; 
    }
    let media: number= 0
    media= sommaVoti(s)/s.voti.length    
    return media
}

//contaPromossi
function contaPromossi(studenti: Studente[]): number{
    let conta: number= 0;
        for(let i: number= 0; i<studenti.length; i++){
                if(media(studenti[i])>=18){
                conta= conta + 1
            }
        }
    return conta
}


let s1: Studente= {nome: "Marco", voti: [29, 26, 30, 28]}
let s2: Studente={nome: "Ben", voti: [28, 28, 29,29]}
let studenti: Studente[] = [
    {nome: "Marco", voti: [20, 24, 28]},
    {nome: "Anna", voti: [12, 14, 16]},
    {nome: "Luca", voti: [18, 18, 18]},
    {nome: "Paola", voti: []}
];

console.log(sommaVoti(s1))
console.log(sommaVoti(s2))
console.log("Media")
console.log(media(s1))
console.log(media(s2))
console.log(contaPromossi(studenti)); // 2

//Inventariio*/
