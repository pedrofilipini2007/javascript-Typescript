// Pegue os pares, dobre e some

const numeros = [12,32,5,5,66,89,13,14,16];

const numerosParesDuplicadoseSomados = numeros
    .filter(valor => valor % 2 === 0) // 12, 32, 66, 14, 16
    .map(valor => valor * 2)          // 24, 64, 132, 28, 32
    .reduce((ac, valor) => ac + valor); // 280

//console.log(numerosParesDuplicadoseSomados);

//leetcode problens

//1920
const nums = [0,2,1,5,3,4]

const ant = []


for(let i = 0; i < nums.length; i++){
    ant[i] = nums[nums[i]];
}

//console.log(ant)

//1431
const candies = [2,3,5,1,3]
const extraCandies = 3

//const mostcandies = Math.max(...candies); //using spread
const mostcandies = candies.reduce((a,b) => Math.max(a,b)) //using reduce
const result = []
console.log(mostcandies)

for(let i = 0; i < candies.length;i++){ //using for
    result[i] = candies[i] + extraCandies >= mostcandies
}

const result1 = candies.map( valor => valor + extraCandies >= mostcandies) // using map

console.log(result1)


