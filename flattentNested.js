function flatten(arr) {
  let result = [];
  for (let item of arr) {
    if (Array.isArray(item)) {
      for (let sub of item) {
        result.push(sub);
      }
    } else {
      result.push(item);
    }
  }
  return result;
}

console.log(flatten([1, 2, [3, 4], [5, [6, 7]]])); 