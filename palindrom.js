function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

// 2️⃣ Palindrome check
function isPalindrome(str) {
  return str === reverseString(str);
}

// ✅ Test
console.log(isPalindrome("madam"));   // true
console.log(isPalindrome("hello")); 