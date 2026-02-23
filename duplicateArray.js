function removeDuplicates(arr) {
  let result = [];  // make sure this is declared
  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }
  return result;
}

console.log("Remove duplicates:", removeDuplicates([1,2,2,3,2,3,4,3]));