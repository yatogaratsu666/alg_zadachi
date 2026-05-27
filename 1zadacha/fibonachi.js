const cache = {};

function fib(n) {
  if (n <= 2) return 1;
  
  if (cache[n]) return cache[n];

  cache[n] = fib(n - 1) + fib(n - 2);
  return cache[n];
}

console.log(`fib(3)  = ${fib(3)}`); //2
console.log(`fib(17) = ${fib(17)}`); //1597
console.log(`fib(32) = ${fib(32)}`); //2178309
