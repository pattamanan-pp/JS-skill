//1

function sayHello() {
    console.log("Hello JavaScript");
}

sayHello();

//2

function showName(name) {
    console.log("Hello "+ name);
}
showName("Dada")
showName("John")

//3

function add(a, b) {
    return a + b;
}

let result = add(10, 20);
console.log(result);

//4

function multiply(a, b) {
    return a * b;
}

result = multiple(5,4)
console.log(result);

//5

function checkNumber(num) {
    if (num % 2 === 0) {
        console.log("Even");
    }
    else{
        console.log("Odd");
        
    }
}

checkNumber(10);
checkNumber(7);
checkNumber(20);