function bubbleSort(arr) {
  const result = [...arr]; 
  const len = result.length;
  
  for (let i = 0; i < len; i++) {
    for (let j = 0; j < len - 1 - i; j++) {
      if (result[j] > result[j + 1]) {
        let temp = result[j];
        result[j] = result[j + 1];
        result[j + 1] = temp;
      }
    }
  }
  return result;
}

const arr1 = [3, 2, 10, -2, 0];
const arr2 = [8, 16, 84, -82, 35];

console.log(bubbleSort(arr1)); //[ -2, 0, 2, 3, 10 ]
console.log(bubbleSort(arr2)); //[ -82, 8, 16, 35, 84 ]
