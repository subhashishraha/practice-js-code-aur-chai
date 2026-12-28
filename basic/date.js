const now = new Date();

console.log(now);             // বর্তমান date/time-এর Date object
console.log(Date.now());      // বর্তমান timestamp, milliseconds-এ
console.log(now.getTime());   // ওই Date object-এর timestamp
console.log(now.toISOString()); // UTC সময়ের ISO string

// const date = new Date(0);

// console.log(date.toISOString());  // "1970-01-01T00:00:00.000Z"


 const date = new Date(2025, 5, 15, 10, 30); 
// new Date(year, monthIndex, day, hours, minutes, seconds, milliseconds)
  
// - জানুয়ারি → 0
// - ফেব্রুয়ারি → 1
// - জুন → 5
// - ডিসেম্বর → 11

console.log(date);
    