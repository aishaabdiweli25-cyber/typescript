interface User {
  name: string;
  age: number;
  isAdmin?: boolean;
}

const user1: User = {
  name: "Alice",
  age: 30,
};
user1.name = "ahmed"
console.log(user1)