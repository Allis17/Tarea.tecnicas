function postivoNegativo(numero){
    if(numero >= 0){
        return "El número es positivo";
    } else {
        return "El número es negativo";
    }   
}
postivoNegativo(5);
postivoNegativo(-3);
function seriePositivoNegativo(n){
    let num=0
    for(let i=1; i<=n; i++){
        num=parseInt(prompt("Ingrese un número: "));
        console.log(postivoNegativo(num))
    }
   
}
seriePositivoNegativo(3);
function seriePositivoNegativo(){
    let numeros=[2,-5,8,-1,0,8,4,-3,-7,6];
    for(let i=0; i<numeros.length; i++){
         console.log(postivoNegativo(numeros[i]))
    }
   
}