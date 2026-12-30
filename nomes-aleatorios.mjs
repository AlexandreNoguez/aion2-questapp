import { randomInt } from "node:crypto";

const primeirosNomes = [
  "Ana", "Bruno", "Carla", "Daniel", "Elisa",
  "Felipe", "Gabriela", "Henrique", "Isabela", "Joao",
  "Larissa", "Marcos", "Natalia", "Pedro", "Sofia",
];

const sobrenomes = [
  "Silva", "Santos", "Oliveira", "Souza", "Costa",
  "Pereira", "Rodrigues", "Almeida", "Nascimento", "Lima",
  "Araujo", "Fernandes", "Carvalho", "Gomes", "Martins",
];

// Combina nomes e sobrenomes e evita repetir os nomes completos ja utilizados.
function gerarNomeAleatorio(nomesUsados) {
  let novoNome;

  do {
    const primeiroNome = primeirosNomes[randomInt(primeirosNomes.length)];
    const sobrenome = sobrenomes[randomInt(sobrenomes.length)];
    novoNome = `${primeiroNome} ${sobrenome}`;
  } while (nomesUsados.has(novoNome));

  nomesUsados.add(novoNome);
  return novoNome;
}

const nomesUsados = new Set();
let nome = "";

// Altera a variavel nome 15 vezes, usando o metodo de geracao a cada iteracao.
for (let i = 0; i < 15; i++) {
  nome = gerarNomeAleatorio(nomesUsados);
  console.log(`${i + 1}. ${nome}`);
}
