let qtdedias= parseInt(prompt("Quantos dias tem o mês?"))
let primeirodomingo = parseInt(prompt("Primeiro domingo"))
var dias
var contdomingos = 1
for(dias = 1; dias<primeirodomingo; dias++){
    document.writeln(dias)
}
document.writeln("<br>")
for(dias= primeirodomingo; dias<=qtdedias; dias++){
    document.writeln(dias)
    for(primeirodomingo = primeirodomingo+7; primeirodomingo<qtdedias; primeirodomingo+=7)
        contdomingos++
}
alert(contdomingos)