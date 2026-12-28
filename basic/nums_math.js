const number = 1263.8564;
// console.log (number.toFixed(3)); // 1263.856   3 ta decimal point show korbe orthat dasomik er pore kato gulo sankha nebe

const number2 = 1263.85646;
// console.log (number2.toPrecision(5)); // 1263.9   jatogulo number nebo vitore tar round kore 5 ta significant digit show korbe

const number3 = 10000000000000;
// console.log(number3.toLocaleString("en-IN")); // 10,00,00,00,00,000   ekhane comma diye number ke alada kora hoyeche


const number4 = 121;
// console.log(number4.toFixed(2)); // 121.00   ekhane 2 ta decimal point show korbe mane dasomik er pore kota ghore sunni nebo



// ++++++++++++++++++++++++++++ math methods ++++++++++++++++++++++++++++++++
// Math holo javaScript er inbuild object jar maddhome amra onek gulo math er kaj korte pari. jemon: pi er value, round, ceil, floor, sqrt, abs etc.


// console.log(Math.PI); // 3.141592653589793   pi er value show korbe
// console.log(Math.round(4.7)); // 5   4.7 ke round kore 5 show korbe
// console.log(Math.round(4.4)); // 4   4.4 ke round kore 4 show korbe

// console.log(Math.ceil(4.1)); // 5   4.1 ke ceil kore 5 show korbe
// console.log(Math.floor(4.9)); // 4   4.9 ke floor kore 4 show korbe

// console.log(Math.sqrt(64)); // 8   64 er square root show korbe
// console.log(Math.abs(-55)); // 55   -55 er absolute value show korbe(- er theke + e nie jai baki sob value posetive thake)


console.log(Math.random()); // 0 theke 1 er moddhe random number show korbe
console.log(Math.random() * 10); // 0 theke 10 er moddhe random number show korbe  
console.log(Math.floor(Math.random() * 10)); // 0 theke 10 er moddhe random number show korbe but decimal point(dasomik sonkha) show korbe na
console.log(Math.floor(Math.random() * 10) + 1); // 1 theke 10 er moddhe random number show korbe but decimal point(dasomik sonkha) show korbe na


const min = 30;
const max = 50;

console.log(Math.floor(Math.random() * (max - min + 1)) + min); // 30 theke 50 er moddhe random number show korbe but decimal point(dasomik sonkha) show korbe na
 