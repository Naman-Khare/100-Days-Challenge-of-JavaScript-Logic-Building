// Reference Data
let student = {
    name: "Rahul",
    age: 20,
    course: "B.Tech",
    marks: [75, 85, 90],
    address: {
        city: "Bhopal",
        state: "Madhya Pradesh"
    }
};

let studentDetails = document.getElementById("studentDetails");
let marksReport = document.getElementById("marksReport");
let updateBtn = document.getElementById("updateBtn");
let updatedDetails = document.getElementById("updatedDetails");

function displayStudent() {
    let { name, age, course } = student;
    let city = student.address?.city;

    studentDetails.textContent =
        `Name: ${name}
Age: ${age}
Course: ${course}
City: ${city}`;
}

function calculateMarks() {
    let marks = student.marks;
    let total = 0;

    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
    }

    let avg = total / marks.length;

    marksReport.textContent =
        `Total: ${total}
Average: ${avg}`;
}

function updateStudent() {
    let newStd = {
        ...student,
        age: 21,
        semester: 2
    };
    let keys = Object.keys(newStd);
    updatedDetails.textContent =
        `Name: ${newStd.name}
Age: ${newStd.age}
Course: ${newStd.course}
City: ${newStd.address?.city}
Semester: ${newStd.semester}
Properties: ${keys.join(", ")}`;
}

updateBtn.addEventListener("click", updateStudent);

displayStudent();
calculateMarks();
