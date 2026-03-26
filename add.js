// let arr = [`sardor`, `valiev`];

// function getString(fullname) {
//   return fullname.slice(0).toUppercase()+;
// }
// console.log(getString(arr));

//===============    V A Z I F A    ================================

// 1. (5/10) Ismlar ro'yxatini tartibga solish
// Sizga foydalanuvchilar ismlari yozilgan massiv berilgan. Massivning oxiriga yangi ism qo'shing (push), birinchi ismni o'chiring (shift) va massivda "Ali" ismi bor-yo'qligini tekshiring (includes).
// Metodlar: push, shift, includes

// let names = ["Valiev", "Sardor"];

// names.push("Ali");
// names.shift();

// console.log(names.includes("Ali"));

//================================================================
//2-masala

// let users = ["Ali", "Vali"];

// users.unshift("Sardor", "Jasur", "Bek");
// users.pop();

// console.log(users.join(", "));

//===============================================================
//3-masala

// let products = ["Apple", "Banana", "Orange", "Apple", "Kiwi"];

// console.log(products.indexOf(`Apple`));
// console.log(products.lastIndexOf(`Apple`));

//================================================================
//4-masala

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// let orta = arr.slice(3, 7);

// console.log(orta);

//=================================================================
//5-masala

// let str = "toshkent-samarqand-buxoro";

// let arr = str.split('-');

// console.log(arr.at(1));

//================================================================
//6-masala

// let shop1 = [`Non`, `Boluchka`];
// let shop2 = [`Olma`, `Nok`];

// let shops = shop1.concat(shop2);

// console.log(shops.includes(`Non`));
// console.log(shops.indexOf(`Non`));

//==============================================================
//  7-masala

// let box = ["Telefon", "Mouse", "Kitob", "Stol", "Stul"];

// box.splice(3, 1, "Monitor", "Klaviatura");

// console.log(box);

//==============================================================
//8-masala

// let text = "Javascript";

// let teskari = text.split("").reverse().join("");

// console.log(teskari);

//==============================================================
// 9-masala

// let userID = [123, 456, 789, 101112];

// let newID = 131415;

// if (userID.includes(newID)) {
//   console.log("Bu ID allaqachon mavjud");
// } else {
//   userID.push(newID);
// }

// console.log(userID);

//==============================================================
//10-masala

let months = ["Yanvar", "Fevral", "Mart", "Aprel"];

months.splice(2, 0, "Bahor");

let newArr = months.slice(0, 2);

let result = newArr.concat(months);

console.log(result.join(", "));
