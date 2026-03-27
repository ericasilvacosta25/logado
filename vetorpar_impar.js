const vpar = [], vimpar = []
let Qtd = parseInt(prompt("Informe os números"))
var contpar = 0, contimpar = 0
for(let i = 0; i<numeros; i++){
   let numero = parseInt(prompt("Número"))
   if(numero%2==0){
    vpar[contpar]=numero
    contpar++
}
else{
    vimpar[contimpar]=numero
    contimpar++
}
}
    document.writeln("Vetor Par<br>")
    for(let i = 0; i<contpar; i++){
        document.writeln(vpar[i])
    }
    document.writeln("Vetor Impar<br>")
    for(let i = 0; i<contimpar; i++){
        document.writeln(vimpar[i]);
    }










