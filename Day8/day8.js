//1
const student = {
    name: "Dada",
    age: 19,
    university: "Mahidol University",
    hobby: "reading"
};

console.log(student.name);
console.log(student.age);
console.log(student.university);
console.log(student.hobby);


//2
const car = {
    brand: "Toyota",
    model: "Yaris",
    year: 2024
};

console.log(car.brand);
console.log(car.model);

//3
const product = {
    name: "Laptop",
    price: 20000
};

product.price = 18000;
product.stock = 5;
console.log(product.name);
console.log(product.price);
console.log(product.stock);

//4
function showStudent(student) {
    console.log("Name: " + student.name);
    console.log("Age: " + student.age);
}

const student2 = {
    name: "Dada",
    age: 85
};

showStudent(student2);

