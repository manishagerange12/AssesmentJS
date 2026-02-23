let users = [
  {name: "abc", age: 42},
  {name: "xyz", age: 18},
  {name: "john", age: 75}
];

let filtered = [];
for (let user of users) {
  if (user.age > 20) filtered.push(user);
}

console.log(filtered);