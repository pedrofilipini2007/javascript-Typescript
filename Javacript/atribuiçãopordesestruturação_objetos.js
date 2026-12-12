const pessoa = {
    nome: 'Jorge',
    sobrenome: ' Royal',
    idade: 23, 
    endereço: {
        cidade: 'vaisefoder',
        rua: 'rua vaitomarbanho',
        numero: 67
    }
};

//Atribuição por desestruturação de objetos
//const {nome:vulgo, idade, signo='Libra'} = pessoa;
//console.log(vulgo, idade, signo);

//const {nome, ...resto} = pessoa;
//console.log(resto)

//desafio
const utilizador = {
    nome: 'Carlos',
    idade: 25,
    profissao: 'Programador',
    endereco: {
        cidade: 'Lisboa',
        pais: 'Portugal'
    }
};

/*Extrair nome e idade do objeto.
Extrair profissao, mas guardar numa variável chamada trabalho.
Criar uma variável signo com valor padrão 'Desconhecido'.
Extrair o endereco numa variável chamada localizacao.
Criar uma variável resto que contenha todas as propriedades, exceto nome e idade.
Mostrar tudo na consola.*/

const {nome, idade, profissao:trabalho, signo = 'Desconhecido', endereco:localizacao, ...resto} = utilizador;
console.log(nome, idade, trabalho, signo,localizacao, resto);


//leetcode probleam

const nums = [3,2,4];
const target = 6;

var twoSum = function(nums, target) {
    for(let i = 0; i < nums.length; i++){
        if(nums.includes(target - nums[i]) && nums.indexOf(target - nums[i]) != i){
            return [i, nums.indexOf(target - nums[i])]
        }
    }
};

console.log(twoSum(nums, target));