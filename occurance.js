function countNumber(arr, n) {
  let count = 0;
  for (let num of arr) {
    if (num === n) count++;
  }
  return count;
}

console.log(countNumber([1,2,2,3,2], 2));