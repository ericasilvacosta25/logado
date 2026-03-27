do{
var examefinal; contEstudantes = 0; 
var contExameFinal;
var nota1 = parseFloat(prompt("Digite a nota1"))
var nota2 = parseFloat(prompt("Digite a nota2"))
var media = (nota1 + nota2)/2
alert(media)
}while("digite-1 para encerrar")
if(media<4){
alert("estudante reprovado")
contAprovado++
}else if(media>=3 && media<6){
    alert("Estudante tem direito ao exame final")
contExameFinal++
}
examefinal = parseFloat(prompt("Digite a nota final"))
let novamedia = (media + examefinal)/2
if(novamedia>5){
    alert("Aprovado")
contReprovado++
}else{
    alert("Aprovado")
    alert("Reprovado")
}








