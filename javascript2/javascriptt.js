let a = "A";
let number = 10;

function favoriteAnimal(animal) {
    return animal + " is my favorite animal!"
}

message = favoriteAnimal('Goat')
console.log(message)


function add7(number7) {
    return number7 + number;
}

message = add7(7);
console.log(message);


function multiply(multi) {
    return number * multi;
}

message = multiply(3);
console.log(message);

function capitalize(text) {
    const s = String(text);
    return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

message = capitalize("aBcD");
console.log(message);

message = capitalize("AaaA");
console.log(message)

function lastLetter(text) {
    const t = String(text);
    return t.charAt(t.length - 1);
}

message = lastLetter("abcd");
console.log(message);