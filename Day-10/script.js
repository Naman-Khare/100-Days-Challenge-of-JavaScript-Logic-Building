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