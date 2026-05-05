// ამოცანა 1

// let arr = [5,4,2,1,6,7,8]

// let result = arr.sort((n, b) => n - b)

// console.log(result)

// ამოცანა 2

// let arr = [5,4,2,1,6,7,8]

// let result = arr.sort((n, b) => b - n)

// console.log(result)

// ამოცანა 3

// const fruits = ["მადონა","ანანასი", "ბალი", "გარგარი", "ვაშლი"];
// fruits.sort()

// console.log(fruits)

// ამოცანა 4

// const fruits = ["მადონა","ანანასი", "ბალი", "გარგარი", "ვაშლი"];

// fruits.sort().reverse();

// console.log(fruits)


// ამოცანა 5

// const fruits = ["მადონა","ანანასი", "ბალი", "გარგარი", "ვაშლი"];
// fruits.sort((t, b) => t.length - b.length)

// console.log(fruits)


// ამოცანა 7

// const students = [
//   { name: "ნიკა", age: 20 },
//   { name: "ანა", age: 22 },
//   { name: "ლუკა", age: 19 },
//   { name: "მარიამი", age: 21 },
//   { name: "გიორგი", age: 20 }
// ];

// let age = students.sort((n, b) => n.age - b.age)

// console.log(age)


// ამოცანა 8

// const products = [
//   { name: "რძე", price: 4.50 },
//   { name: "პური", price: 1.20 },
//   { name: "ყველი", price: 15.80 },
//   { name: "კვერცხი", price: 5.40 },
//   { name: "შაქარი", price: 3.10 }
// ];

// let prices = products.sort((n, b) => n.price - b.price);

// console.log(prices)

// ამოცანა 9


// const students = [
//   { name: "ნიკა", age: 20 },
//   { name: "ანა", age: 22 },
//   { name: "ლუკა", age: 19 },
//   { name: "მარიამი", age: 21 },
//   { name: "გიორგი", age: 20 }
// ];

// let users = students.sort((a,b) => a.name.localeCompare(b.name, "ka"))


// console.log(users)


// ამოცანა 10

// const students = [
//   {name: "გია", age: 29},
//   { name: "ნიკა", age: 20 },
//   { name: "ანა", age: 22 },
//   { name: "ლუკა", age: 19 },
//   { name: "მარიამი", age: 21 },
//   { name: "გიორგი", age: 20 }
// ];

// students.sort((a,b) =>{
//     const lastCharA = a.name.at(-1);
//     const lastCharB = b.name.at(-1)

//     return lastCharA.localeCompare(lastCharB, 'ka')
// }) 


// console.log(students)

// ამოცანა 11

// let arr = [5,4,2,1,6,7,8]

// arr.sort((a, b) =>{
    
//         return (a % 2) - (b % 2)
   
// })

// console.log(arr)


// ამოცანა 12

// let arr = [5,4,2,1,6,7,8]

// arr.sort((a, b) =>{
//     return (b % 2) - (a % 2)
// })

// console.log(arr)

// ამოცანა 15

// const students = [
//   {name: "გია", age: 29},
//   { name: "ნიკა", age: 20 },
//   { name: "ანა", age: 22 },
//   { name: "ლუკა", age: 19 },
//   { name: "მარიამი", age: 21 },
//   { name: "გიორგი", age: 20 }
// ];

// let rearrangedStudents = students.map(s => ({
//     age: s.age,
//     name: s.name
// }))


// console.log(rearrangedStudents)

// ამოცანა 16

// let arr = [-1,-5,-3,5,4,2,1,6,7,8]

// arr.sort((a,b) => a - b)

// console.log(arr)

// ამოცანა 18

//  const students = [
//   {name: "გია", age: 29},
//   { name: "ნიკა", age: 20 },
//   { name: "ანა", age: 22 },
//   { name: "ლუკა", age: 19 },
//   { name: "მარიამი", age: 21 },
//   { name: "გიორგი", age: 20 }
// ];

// students.sort().reverse()


// console.log(students)

// ამოცანა 19


// let arr = [-1,-5,-3,5,4,2,1,6,7,8]

// arr.sort(() => Math.random() - 0.5);

// console.log(arr)

// ამოცანა 20

// const cars = [
//   { brand: "Toyota", model: "Camry", year: 2020, price: 1000 },
//   { brand: "Tesla", model: "Model 3", year: 2022, price: 9000 },
//   { brand: "BMW", model: "M4", year: 2018, price: 2000 },
//   { brand: "Mercedes", model: "C-Class", year: 2021, price: 50000 },
//   { brand: "Audi", model: "A6", year: 2018, price: 300 }
// ];

// cars.sort((a, b) =>{
//     if(a.price === 1000) return 1
//     if(b.price === 1000) return -1
//     return 0;
// })

// console.log(cars)


// ამოცანა 21
// const cars = [
//   { brand: "Toyota", model: "Camry", year: 2020, price: 1000 },
//   { brand: "Tesla", model: "Model 3", year: 2022, price: 9000 },
//   { brand: "BMW", model: "M4", year: 2018, price: 2000 },
//   { brand: "Mercedes", model: "C-Class", year: 2021, price: 50000 },
//   { brand: "Audi", model: "A6", year: 2018, price: 300 }
// ];

// let filt = cars.filter(t => t.brand.includes("a"))

// console.log(filt)


// ამოცანა 22
// const cars = [
//   { brand: "Toyota", model: "Camry", year: 2020, price: 1000 },
//   { brand: "Tesla", model: "Model 3", year: 2022, price: 9000 },
//   { brand: "BMW", model: "M4", year: 2018, price: 2000 },
//   { brand: "Mercedes", model: "C-Class", year: 2021, price: 50000 },
//   { brand: "Audi", model: "A6", year: 2018, price: 300 }
// ];

// let filt = cars.filter(t => t.brand[0].includes("M"))

// console.log(filt)


// ამოცანა 23


// const cars = [
//   { brand: "Toyota", model: "Camry", year: 2020, price: 1000 },
//   { brand: "Tesla", model: "Model 3", year: 2022, price: 9000 },
//   { brand: "BMW", model: "M4", year: 2018, price: 2000 },
//   { brand: "Mercedes", model: "C-Class", year: 2021, price: 50000 },
//   { brand: "Audi", model: "A6", year: 2018, price: 300 }
// ];

// let filt = cars.filter(t => t.brand.endsWith("a"))

// console.log(filt)

// ამოცანა 24

// const words = ["Apple", "Google", "Facebook", "Tesla", "School", "Book", "Car"];

// let filt = words.filter(t => t.includes("oo"))

// console.log(filt)

// ამოცანა 25

// const words = ["Apple", "Google", "Facebook", "besla", "School", "Book", "Car"];

// let x = "AEIOU";

// let filt = words.filter(t => x.includes(t[0].toUpperCase()))


// console.log(filt)

// ამოცანა 26

// const words = ["Apple", "Google", "Facebook", "besla", "School", "Book", "Car"];

// let filt = words.filter(t => t.endsWith("e"))

// console.log(filt)

// ამოცანა 27

// const words = ["Apple", "Google", "Facebook", "besla", "School", "Book", "Car"];

// let some = words.some(t => t.includes("javaScript"));

// console.log(some)

// ამოცანა 28

// const words = ["Apple", "Car1", "Google", "User2024", "Facebook", "3D_Model", "Book"];

// let filt = words.filter(t => /\d/.test(t))

// console.log(filt)

// ამოცანა 29


// const words = ["Apple", "Car1", "Google", "user2024", "facebook", "3D_Model", "book"];


// let filt = words.filter(t => t[0] >= `a` && t[0] <= `z`)

// console.log(filt)

// ამოცანა 30

// const words = ["Apple", "Car1", "Google", "user2024", "facebook", "3D_ModeL", "booK"];

// let filt = words.filter(t => {
//     let lastChar = t.at(-1);
//     return lastChar >= `A` && lastChar <= `Z`;
// })


// console.log(filt)


// ამოცანა 31

// const words = ["preApple", "Car1", "Google", "user2024", "preface@book", "3D_ModeL", "booK@"];

// let filt = words.filter(t => t.includes("@"))

// console.log(filt)

// ამოცანა 32

// const words = ["preApple", "Car1", "Go opregle", "user2024", "preface@book", "3D_ModeL", "booK@"];

// let filt = words.filter(t => t.includes(" "))

// console.log(filt)

// ამოცანა 33

// const words = ["preApple", "Car1", "Goopregle", "user2024", "preface@book", "3D_ModeL", "booK@"];

// let filt = words.filter(t => t.startsWith("pre"))

// console.log(filt)

// ამოცანა 34

// const words = ["drinking","preApple", "Car1", "Goopregle", "user2024", "preface@book", "3D_ModeL", "booK@"];

// let filt = words.filter(t => t.endsWith("ing"))

// console.log(filt)

// ამოცანა 35

// const words = ["drinking","apple", "Car1", "Goopregle", "user2024", "preface@book", "3D_ModeL", "booK@"];

// let vovel = "aeiou";

// let filt = words.filter( t =>{
//     return t.split("").some(char => vovel.includes(char.toLowerCase()))
// })
// console.log(filt)

// ამოცანა 36

// const words = ["drinking","apple", "Car1", "Goopregle", "user2024", "preface@book", "3D_ModeL", "booK@"];

// let filter = words.filter(t => !t.includes("a"))

// console.log(filter)

// ამოცანა 37 

// const words = ["x","zura","drinking","apple", "Car1", "Goopregle", "user2024", "preface@book", "3D_ModeL", "booK@"];

// let filter = words.filter(t =>{
//     if(t.length){
//         let firstChar = t[0]

//         return firstChar === "x" || firstChar === "z"
//     }
// })


// console.log(filter)

// ამოცანა 38

// const words = ["glass", "zura", "drinking", "apple", "Car1", "status", "user2024", "preface@book", "3D_ModeL", "booK@"];

// let filter = words.filter(t => t.toLowerCase().endsWith("s"))


// console.log(filter)

// ამოცანა 39

// const words = ["Drinking","apple", "Car1", "Goopregle", "user2024", "preface@book", "3D_ModeL", "booK@"];

// let filter = words.filter(t => /[A-Z]/.test(t))


// console.log(filter)

// ამოცანა 40

// const words = ["Drinking","apple", "Car1", "Goopregle", "user2024", "preface@book", "3D_ModeL", "booK@"];

// let filter = words.filter(t =>{
//     return t === t.toLowerCase()
// })

// console.log(filter)


// ამოცანა 41

// let nums = [1, 2, 3, 2, 4, 5, 1, 6];

// let now = new Set(nums)

// console.log(now)

// ამოცანა 42

// const words = ["apple", "banana", "apple", "orange", "banana", "kiwi"];

// let now = new Set(words)

// console.log(now)

// ამოცანა 43

// let nums = [1, 2, 3, 2, 4, 5, 1, 6];

// let now = new Set(nums)

// console.log(now.size)

// ამოცანა 44

//  const words = ["apple", "banana", "apple", "orange", "banana", "kiwi"];

//  let now = new Set(words);

//  console.log(now.size)

// ამოცანა 45

// let nums = [1, 2, 3, 2, 4, 5, 1, 6];

// let doublikates = new Set(nums).size !== nums.length;

// console.log(doublikates ? "არის" : "არ არის")

// ამოცანა 46

// let nums = [1, 2, 3, 2, 4, 5, 1, 6];

// let doublikates = new Set(nums);

// console.log(doublikates)

// ამოცანა 47

// let nums1 = [1, 2, 3, 2, 4, 5, 1, 6];
// let nums2 = [1,2,1,6,8];

// let filt = nums1.filter(item => nums2.includes(item))

// let doublikates = new Set(filt)


// console.log(doublikates)

// ამოცანა 48

// let nums1 = [1, 2, 3, 2, 4, 5, 1, 6];
// let nums2 = [1,2,1,6,8];

// let now = nums1.filter(item => !nums2.includes(item));

// let onlodoublikates = new Set(now)

// console.log(onlodoublikates)

// ამოცანა 49

// let nums1 = [1, 2, 3, 2, 4, 5, 1, 6];
// let nums2 = [1,2,1,6,8];

// let doublikates = [...new Set([...nums1,...nums2])]

// console.log(doublikates)

// ამოცანა 50

// let nums1 = [1, 2, 3, 2, 3, 2, 4, 5, 1, 6];
// let seen = new Set();

// let firstChar = nums1.find(n =>{
//     if(seen.has(n)) return n;
//     seen.add(n)
//     return false
// })

// console.log(firstChar)

// ამოცანა 51

// let nums1 = [1, 2, 3, 2, 3, 2, 4, 5, 1, 6];

// let seen = new Set(nums1)

// console.log(seen)

// ამოცანა 52

// let nums1 = [1, 2, 3, 2,];

// let seen = new Set([...nums1, 5, 8])

// console.log(seen)

// ამოცანა 53

// let mySet = new Set([1,2,3,4,5]);

// let myArr = [...mySet]

// console.log(myArr)

// ამოცანა 54

// const mySet = new Set(["apple", "banana", "kiwi"]);

// console.log(mySet.has("apple"))
// console.log(mySet.has("gia"))

// ამოცანა 55

// const mySet = new Set(["apple", "banana", "kiwi"]);

// mySet.delete("apple")

// console.log(mySet)

// ამოცანა 56

// const mySet = new Set(["apple", "banana", "kiwi"]);

// let localeCompare = mySet;


// ამოცანა 57 ამოცანა 58

//  const mySet = new Set(["apple", "banana", "kiwi"]);

//   let localeCompare = mySet;
 
//   localeCompare.delete("apple")

//   console.log(localeCompare)

// ამოცანა 59

//  const mySet = new Set(["apple", "banana", "kiwi"]);

//  let localeCompare = mySet;

//  localeCompare.clear()

//  console.log(localeCompare)

// ამოცანა 62  ამოცანა 63

// const mySet = new Set(["apple", "banana", "kiwi"]);

// let localeCompare = mySet;

// localeCompare.add("giorgi")

// console.log(localeCompare)

// const mySet = new Set(["apple", "banana", "kiwi"]);

// let localeCompare = [new Set([...mySet,"giorgi"])]

// console.log(localeCompare)

// ამოცანა 64

// const mySet = new Set(["apple", "banana", "kiwi"]);

// let localeCompare = mySet.clear();

// localeCompare = [...new Set([1,2,3])]

// console.log(localeCompare)

// ამოცანა 65

// const mySet = new Set(["apple", "banana", "kiwi"]);

// let count = mySet.size;

// console.log(count)


// ამოცანა 66

// const mySet = ["apple", "banana", "kiwi"];

// let every = mySet.some(t => t.includes("kiwi"))

// console.log(every)

// ამოცანა 67
// const usernameInput = document.getElementById('username');
// const rememberCheckbox = document.getElementById('remember');
// const userpasinput = document.getElementById("userpassword")

// window.onload = function(){
//     const savdName = localStorage.getItem(`user`)
//     const savdPass = localStorage.getItem(`pass`)

//     if(savdName && savdPass){
//         usernameInput.value = savdName;
//         userpasinput.value = savdPass;
//         rememberCheckbox.checked = true
//     }
// }

// function login(){
//     const name = usernameInput.value;
//     const pass = userpasinput.value

//     if(rememberCheckbox.checked){
//         localStorage.setItem("user",name)
//         localStorage.setItem("pass",pass)
//     }else{
//         localStorage.removeItem("user")
//         localStorage.removeItem("pass")
//     }
//     alert("გამარჯობა" + name + "!")
// }



const userNameInput = document.getElementById("username")
const userPassInput = document.getElementById("userpass")
const checkbox = document.getElementById("checkbox")

window.onload = function(){
    let savdName = localStorage.getItem("user")
    let savdPass = localStorage.getItem("pass")

    if(userNameInput && userPassInput){
        userNameInput.value = savdName;
        userPassInput.value = savdPass;
        checkbox.checked = true
    }
}

function logIn(){
    let name = userNameInput.value;
    let pass = userPassInput.value;

    if(checkbox.checked){
        localStorage.setItem("user",name)
        localStorage.setItem("pass",pass)
    }else{
        localStorage.removeItem("user")
        localStorage.removeItem("pass")
    }
    alert("გამარჯობა: " + name + "!")
}

// 

document.addEventListener("DOMContentLoaded",() =>{
    const registerLink = document.getElementById("registerLink");
    const logInLink = document.getElementById("logInLink");
    const logInContainer = document.getElementById("logInContainer")
    const registerContainer = document.getElementById("registerContainer")

    registerLink.addEventListener("click",(e) =>{
        e.preventDefault()
        registerContainer.classList.remove("hidden")
        logInContainer.classList.add("hidden")
    })
    logInLink.addEventListener("click",(e) =>{
        e.preventDefault()
        registerContainer.classList.add("hidden")
        logInContainer.classList.remove("hidden")
    })
})

userPassInput.addEventListener("input",() =>{
 let value = userPassInput.value
if(value.length === 0){
    userPassInput.style.border = ""
}else if(value.length < 8){
    userPassInput.style.border = "1px solid red"
}else{
    userPassInput.style.border = "1px solid green"
}  
})
