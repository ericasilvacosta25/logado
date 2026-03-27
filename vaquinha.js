//fazer um vetor que caiba21 pessoas//
const vetor = []
let soma = 0
let pessoas = parseInt(prompt("Quantas pessoas irão contribuir?"))
for(let i = 0; i<pessoas; i++){
    vetor[i] = parseFloat(prompt("Contribuição"))
    soma+= vetor[i]
}
alert(`vaquina : R$ ${soma}`)
for(let i= 0; i<pessoas;i++){
    document.writeln(vetor[i])
}
