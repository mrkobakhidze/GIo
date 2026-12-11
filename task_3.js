// 1. Დაბეჭდეთ რიცხვები 2 დან 8 მდე
// 2. 5 დან 35 - ის ჩათვლით დაბეჭდეთ ყოველი მეოთხე რიცხვი (უნდა დაიბეჭდოს 5,9,13…)
// 3. დაბეჭდეთ 3 დან 8 მდე რიცხვების ნამრავლი
// 4. Გამოაცხადეთ ობიექტი person რომელსაც აქვს firstName, lastName, age და დაბეჭდეთ person-სრული სახელი ( სახელი და გვარი)
// 5. დაბეჭდეთ ბონუსი: თუ 
// ხელფასი არის 1000 - ბონუსი ხელფასის 20%
// ხელფასი არის 1000 დან 2000მდე  - ბონუსი ხელფასის 10%
// ხელფასი არის 2000 დან 5000მდე  - ბონუსი ხელფასის 5%
// თუ ხელფასი 5000 მეტია - ბონუსი არის 0
// 6. დაწერეთ მასივი fruits ელემენტებით ["Apple", "Banana", "Orange"]; დაბეჭდეთ მასივის თითოეული წევრი.
// 7. დაამატეთ fruits მასივის თავში Grapes და ბოლოში  Pineapples დაბეჭდეთ fruits
// 8.დაბეჭდეთ 1 დან 34 მდე რიცხვების ჯამი


// 1.
// for(let i=2;i<=8;i++) {
//     console.log(i)
// }

// 2.
// for(let i=5;i<=35;i+=4){
//     console.log(i)
// }

// 3.
// let x=1
// for(let i=3;i<=8;i++){
//     x*=i
// }
// console.log(x)

// 4.
// let person = {
//     firstName: "Giorgi",
//     lastName: "Kobakhidze",
//     age: 31
// }
// console.log(`${person.firstName} ${person.lastName}`)

// 5.
// let salary = 40
// if(salary<1000){
//     console.log(`თქვენ არასწორად მიუთითეთ თანხა`)
// } else if(salary === 1000){
//     console.log(`ბონუსი - ${salary/5}`)
// } else if(salary>1000 && salary<2000) {
//     console.log(`ბონუსი - ${salary/10}`)
// } else if(salary>=2000 && salary<5000) {
//     console.log(`ბონუსი - ${salary/20}`)
// } else if(salary>=5000){
//     console.log(`ბონუსი - 0`)
// }

// 6. -7.
// let fruits = ["Apple","Banana","Orange"]
// for(let i=0;i<fruits.length;i++){
//     console.log(fruits[i])
// }
// fruits.unshift("Grapes")
// console.log(fruits)
// fruits.push("Pineapples")
// console.log(fruits)

// 8.
// let x=0
// for(let i=1;i<+=34;i++){
//     x+=i
// }
//     console.log(x)
// 