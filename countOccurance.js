function countWord(sentence, word) {
  let words = sentence.split(" ");
  let count = 0;
  for (let w of words) {
    if (w === word) count++;
  }
  return count;
}

console.log(countWord("hello world hello", "hello"));