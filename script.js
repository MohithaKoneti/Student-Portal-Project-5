
// Load student data from JSON storage
let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;

// Get HTML elements
const studentForm = document.getElementById("studentForm");
const studentsContainer = document.getElementById("studentsContainer");
const formMessage = document.getElementById("formMessage");
const submitBtn = document.getElementById("submitBtn");

// Save student data as JSON
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Display students dynamically using DOM
function displayStudents() {
    studentsContainer.innerHTML = "";

    if (students.length === 0) {
        studentsContainer.textContent = "No students registered yet.";
        return;
    }

    students.forEach(function(student, index) {
        const card = document.createElement("div");
        card.className = "student-card";

        const name = document.createElement("p");
        name.textContent = "Name: " + student.name;

        const roll = document.createElement("p");
        roll.textContent = "Roll Number: " + student.roll;

        const email = document.createElement("p");
        email.textContent = "Email: " + student.email;

        const course = document.createElement("p");
        course.textContent = "Course: " + student.course;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", function() {
            editIndex = index;

            document.getElementById("name").value = student.name;
            document.getElementById("roll").value = student.roll;
            document.getElementById("email").value = student.email;
            document.getElementById("course").value = student.course;

            submitBtn.textContent = "Update Student";
            formMessage.textContent = "Edit student details and click Update.";
            document.getElementById("name").focus();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            students.splice(index, 1);
            saveStudents();
            displayStudents();
            formMessage.textContent = "Student deleted successfully!";
            formMessage.style.color = "green";
        });

        card.appendChild(name);
        card.appendChild(roll);
        card.appendChild(email);
        card.appendChild(course);
        card.appendChild(editButton);
        card.appendChild(deleteButton);

        studentsContainer.appendChild(card);
    });
}

// Add or update student
studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    const email = document.getElementById("email").value.trim();
    const course = document.getElementById("course").value.trim();

    const student = { name, roll, email, course };

    const duplicate = students.some(function(existing, index) {
        return existing.roll.toLowerCase() === roll.toLowerCase()
            && index !== editIndex;
    });

    if (duplicate) {
        formMessage.textContent = "Roll number already exists!";
        formMessage.style.color = "red";
        return;
    }

    if (editIndex === -1) {
        students.push(student);
        formMessage.textContent = "Student added successfully!";
    } else {
        students[editIndex] = student;
        editIndex = -1;
        formMessage.textContent = "Student updated successfully!";
    }

    formMessage.style.color = "green";

    saveStudents();
    displayStudents();
    studentForm.reset();
    submitBtn.textContent = "Add Student";
});

// Fetch sample student details from API
document.getElementById("loadSampleBtn").addEventListener("click", async function() {
    const apiMessage = document.getElementById("apiMessage");

    apiMessage.textContent = "Loading sample students...";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        const sampleStudents = data.slice(0, 5);

        sampleStudents.forEach(function(item) {
            students.push({
                name: item.name,
                roll: "API-" + item.id,
                email: item.email,
                course: "Sample Course"
            });
        });

        saveStudents();
        displayStudents();

        apiMessage.textContent = "Sample student details loaded successfully!";
        apiMessage.style.color = "green";

    } catch (error) {
        apiMessage.textContent = "Unable to fetch data. Check your internet connection.";
        apiMessage.style.color = "red";
    }
});

// Display saved students when page opens
displayStudents();
