//1
let fruits = ["Apple", "Banana", "Mango"];
console.log(fruits);

//2
let colors = ["Red", "Blue", "Green", "Yellow"];
console.log(colors[0]);
console.log(colors[3]);

//3
let numbers = [10, 20, 30];
numbers.push(40);
numbers.push(50);

console.log(numbers);

//4
let animals = ["Cat", "Dog", "Bird", "Fish"];
animals.pop();

console.log(animals);

//5
let scores = [80, 75, 90, 85, 100];
let sum = 0;

for (let i = 0; i < scores.length; i++) {
    console.log(scores[i]);
    sum += scores[i];
}

console.log("Total: " + sum);