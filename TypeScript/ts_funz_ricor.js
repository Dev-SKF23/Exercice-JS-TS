"use strict";
// numeri triangolari
//casdo induttivo: triangolo(n) = n + triangolo(n-1)*
//caso base: n=1 -> triangolo(1)= 1
function triangle(n) {
    if (n == 1)
        return 1;
    else
        return n + triangle(n - 1);
}
console.log(triangle(6));
