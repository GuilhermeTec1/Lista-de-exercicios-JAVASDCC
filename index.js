// 1.
let nomes = ["João", "Maria", "Pedro", "Ana", "Carlos"];

console.log(nomes[0]);


// 2.
let cores = ["Azul", "Verde", "Vermelho", "Amarelo"];

console.log(cores[cores.length - 1]);


// 3.
cores.push("Roxo");

console.log(cores.length);


// 4.
let numeros = [10, 20, 30, 40, 50];

for (let i = 0; i < numeros.length; i++) {
    console.log(numeros[i]);
}


// 5.
let pessoa = {
    nome: "Lucas",
    idade: 18,
    cidade: "Recife"
};

console.log(pessoa.nome);


// 6.
pessoa.idade = 19;

console.log(pessoa);


// 7.
pessoa.profissao = "Programador";

console.log(pessoa);


// 8.
let carro = {
    marca: "Toyota",
    modelo: "Corolla",
    ano: 2022,
    cor: "Prata"
};

console.log(carro);


// 9.
let alunos = [
    { nome: "Ana", nota: 8.5 },
    { nome: "Pedro", nota: 7.0 },
    { nome: "Maria", nota: 9.2 }
];

console.log(alunos[0].nota);


// 10.
alunos.push({
    nome: "Carlos",
    nota: 8.8
});

console.log(alunos);


// 11.
for (let i = 0; i < alunos.length; i++) {
    console.log(alunos[i].nome);
}
