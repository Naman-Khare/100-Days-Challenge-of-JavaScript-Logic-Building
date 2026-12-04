// Topic - Objects

// Task - 1 
let product = {
    name: "Laptop",
    price: 65000,
    brand: "Acer",
    category: "Electronics"
}   

console.log(product.name);
console.log(product.price);
console.log(product["brand"]);
console.log(product.category);

// Task - 2
let student = {
    name: "Hello",
    age: 20,
    course: "B.Tech",
    city: "Delhi"
};

student.age = 21;
student.city = "Indore";
student.College = "IIM";
delete student.course;
console.log(student);

// Task - 3
let employee = {
    name: "Rahul",
    salary: 30000,
    address: {
        city: "Delhi",
        state: "Delhi"
    }
}; 

console.log(employee.address.city);
employee.address.state = "Madhya Pradesh";
employee.address.pincode = 462001;
console.log(employee);

// task - 4
let car = {
    brand: "Toyota",
    model: "Fortuner",
    year: 2024,

    start:function(){
        console.log("Car Started")
    }
}

// task - 5 
let mobile = {
    brand:"Samsung",
    model:"S25",
    price:80000,
    showDetail:function(){
        console.log(this.brand + this.model);
    }
}

// task - 6
let products = {
    name: "Laptop",
    brand: "Acer",
    price: 65000,
    category: "Electronics"
};

console.log(Object.keys(products))
console.log(Object.values(products))
console.log(Object.entries(products))

// task - 7
let mobiles = {
    brand: "Samsung",
    model: "S25",
    price: 80000
};

let {brand , model , price} = mobiles;

// task - 8 
let user = {
    name: "Aman",
    age: 21,
    city: "Bhopal"
};

let newUser = {
    ...user,
    age:22,
    course: "B.Tech"
}

console.log(user)
console.log(newUser)

// task - 9
let student = {
    name: "Rahul",
    age: 20
};

let course = {
    subject: "JavaScript",
    duration: "3 Months"
};

let studentDetails = Object.assign({},student,course);

console.log(studentDetails);

// task - 10
let employee = {
    name: "Rahul",
    department: {
        name: "Development",
        details: {
            location: "Bhopal"
        }
    }
};

console.log(employee.department?.name);
console.log(employee.department?.details?.location);
console.log(employee.salary);
console.log(employee.department?.details?.pincode);