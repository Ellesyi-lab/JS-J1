// Déclarer une fonction

function sayHello(name, age) {
    // name est un paramètre
    // instruction à éxécuter
    console.log(`Bonjour, je m'appelle ${name} et j'ai ${age} ans`);
    console.log("J'ai", age)
}
// Appeler une fonction
sayHello("Leslie", 22);
// Leslie est un argument 
sayHello("Romain", 19);


function sum(a, b) {
    return a + b;
}
sum(10,22);

console.log(sum(10,22)); 
