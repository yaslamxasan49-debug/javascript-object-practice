
// Q1. Student Object
let student1 = {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "B"
};
console.log(student1);


// Q2. Car Object - Dot Notation
let car2 = {
    brand: "Toyota",
    model: "Corolla",
    color: "Blue",
    year: 2023
};
console.log(car2.brand);
console.log(car2.model);


// Q3. Book Object - Bracket Notation
let book3 = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    pages: 180,
    genre: "Fiction"
};
console.log(book3["title"]);
console.log(book3["author"]);


// Q4. Change Object Properties
let student4 = {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "B"
};
student4.age = 21;
student4.grade = "A";
console.log(student4);


// Q5. Change City
let customer5 = {
    name: "Hodan",
    phone: "0612345678",
    city: "Mogadishu"
};
customer5["city"] = "Hargeisa";
console.log(customer5);


// Q6. Add New Properties
let student6 = {
    name: "Amina",
    major: "Data Science"
};
student6.nationality = "Somali";
student6["phoneNumber"] = "0615555555";
console.log(student6);


// Q7. Object Method - greet()
let student7 = {
    name: "Ahmed",
    age: 22,
    major: "Information Technology",
    greet: function() {
        console.log("Hello, my name is " + this.name);
    }
};
student7.greet();


// Q8. Bank Account
let bankAccount8 = {
    holderName: "Mohamed",
    balance: 2500,
    showBalance: function() {
        console.log("Name: " + this.holderName);
        console.log("Balance: " + this.balance);
    }
};
bankAccount8.showBalance();


// Q9. Calculate Total
let product9 = {
    name: "Laptop",
    price: 750,
    quantity: 10,
    calculateTotal: function() {
        return this.price * this.quantity;
    }
};
console.log(product9.calculateTotal());


// Q10. for...in Loop
let employee10 = {
    name: "Fatima",
    position: "Developer",
    department: "IT",
    salary: 900
};
for (let key in employee10) {
    console.log(key + ": " + employee10[key]);
}


// Q11. Object.keys()
let student11 = {
    name: "Hassan",
    age: 21,
    major: "Computer Science",
    grade: "A"
};
console.log(Object.keys(student11));


// Q12. Object.values()
let student12 = {
    name: "Maryan",
    age: 20,
    major: "Data Science",
    grade: "B"
};
console.log(Object.values(student12));


// Q13. Object.entries()
let product13 = {
    name: "Phone",
    price: 350,
    category: "Electronics",
    stock: 20
};
console.log(Object.entries(product13));


// Q14. Student with Courses Array
let student14 = {
    name: "Ahmed",
    age: 21,
    major: "Computer Science",
    courses: ["JavaScript", "Python", "SQL"]
};
console.log(student14.name);
console.log(student14.courses);


// Q15. Employee with Skills
let employee15 = {
    name: "Hodan",
    position: "Data Analyst",
    skills: ["Python", "SQL", "Excel", "Power BI"]
};
console.log(employee15.name);
console.log(employee15.skills);


// Q16. Restaurant Object
let restaurant16 = {
    name: "Hodan Restaurant",
    location: "Mogadishu",
    menu: ["Rice", "Pasta", "Chicken", "Fish"]
};
console.log(restaurant16.name);
console.log(restaurant16.menu[0]);
console.log(restaurant16.menu[3]);


// Q17. Add and Change Array Items
let student17 = {
    name: "Amina",
    courses: ["Statistics", "Python", "Machine Learning", "Database"]
};
student17.courses.push("NLP");
student17.courses[3] = "SQL";
console.log(student17);


// Q18. Nested Student Address
let student18 = {
    name: "Abdullahi",
    address: {
        city: "Mogadishu",
        district: "Hodan",
        street: "Makaar"
    }
};
console.log(student18.name);
console.log(student18.address.city);


// Q19. Customer with Account
let customer19 = {
    name: "Khadra",
    account: {
        accountNumber: "ACC5001",
        accountType: "Savings",
        balance: 3200
    }
};
console.log(customer19.name);
console.log(customer19.account.balance);


// Q20. Change Nested Phone
let employee20 = {
    name: "Hassan",
    position: "IT Manager",
    contact: {
        phone: "0611122334",
        email: "hassan@company.com"
    }
};
employee20.contact.phone = "0619999999";
console.log(employee20.contact);


// Q21. Student with Multiple Properties
let student21 = {
    name: "Mohamed",
    studentId: "S001",
    courses: ["JavaScript", "Database", "Networking"],
    address: {
        city: "Mogadishu",
        district: "Wadajir"
    }
};
console.log(student21.name);
console.log(student21.courses[1]);
console.log(student21.address.city);


// Q22. Product with Features and Supplier
let product22 = {
    name: "Laptop",
    price: 900,
    features: ["8GB RAM", "256GB SSD", "Core i5"],
    supplier: {
        name: "SomTech",
        country: "Somalia"
    }
};
console.log(product22.name);
console.log(product22.features);
console.log(product22.supplier.name);


// Q23. Student Constructor Function
function Student23(name, age, major) {
    this.name = name;
    this.age = age;
    this.major = major;
}

let student23a = new Student23("Ali", 20, "Computer Science");
let student23b = new Student23("Amina", 22, "Data Science");

console.log(student23a);
console.log(student23b);


// Q24. Car Class
class Car24 {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }

    showInfo() {
        console.log(this.brand + " " + this.year);
    }
}

let car24a = new Car24("Toyota", 2022);
let car24b = new Car24("BMW", 2024);

car24a.showInfo();
car24b.showInfo();


// Q25. JSON.parse() and JSON.stringify()
let jsonData25 = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

let student25 = JSON.parse(jsonData25);

console.log(student25.name);
console.log(student25.courses);

student25.university = "Jamhuriya University";

let newJson25 = JSON.stringify(student25);

console.log(newJson25);
