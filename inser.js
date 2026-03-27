let n = 0;
while (vetor[n] !== undefined) n++;
for (let i = 1; i < n; i++) {
    let chave = vetor[i], j = i - 1;
    while (j >= 0 && vetor[j] > chave) {
        vetor[j + 1] = vetor[j];
        j--;
    }
    vetor[j + 1] = chave;
}
let s = "", i = 0;
while (resultado[i] !== undefined) s += (i++ ? ", " : "") + resultado[i];
alert("Vetor ordenado: " + s);
