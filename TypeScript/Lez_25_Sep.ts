console.clear()

let A:number[]= [3, 4, 8];
let a: number, b: number, c: number, d: number
[a, b, c, d]= A
// ici nous avons le d qui montre a l'ecran undefined parce que nous avons que trois element dans l'array 
/* mais nous pouvons ajouter directement une valeur a d pour qu'il le montre directement 
a l'ecran sans le declarer initialement dans l'array ce qui donne
[a, b, c, d= 38]= A */
// a= A[0]
// b= B[1]
// c= C[2]
// d= D[3]
console.log(a, b, c, d)




// Nous voulons assigner y a x et vice versa
let x: number= 1
let y: number= 2

//[x, y]= [y, x]
//console.log(x, y)



function f(x: number, y: number): [number, number, number]{
    return [x, y, x+y]; 
}

//let re: number[]= f(1, 2); 
//let somma: number= res[2]
//[,,somma]= f(1, 2); 

let B: number[][]= [[1, 5] ]
let a1: number[], b1: number[]
[a1, b1]= B; // a1=B[0]=[1, 5], b1[B]