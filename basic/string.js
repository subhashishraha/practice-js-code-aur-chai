//normal string 


const name = "sanju"; // string primitive bole ei vabe string likle. er typeof holo string.
const name2 = "rohit";
 console.log(`my name us ${name}. my friend name is ${name2}`);   

 // ${} etake bole interpoletion ba substitution. r puro `` er modhye lekha ke bola hoi template litaral expression.
 

const one = new String("hare krisna"); // eivabe likle etar typeof hoi object.
console.log(`sobai bolo ${one}.`);
//eivabe string likle amra direct object hisabe bivinno object method direct babohar korte pari. 



//strings method()
const email = "  SANJU@example.com  ";

const cleanedEmail = email.trim().toLowerCase();

console.log(cleanedEmail); // "sanju@example.com"
console.log(cleanedEmail.includes("@")); // true
console.log(cleanedEmail.endsWith(".com")); // true

// string concatination

const firstName = "Subhashish";
const lastName = "Raha";

const result = firstName
    .concat(" ", lastName)
    .toUpperCase();

console.log(result); // string concatination

