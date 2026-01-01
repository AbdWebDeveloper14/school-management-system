// Check logged-in user
const loggedUsers = JSON.parse(localStorage.getItem("SchoolManagementLoggedInUsers")) || [];
if(loggedUsers.length === 0){
    alert("No user logged in! Please login first.");
    window.location.href = "login.html";
}
const currentUser = loggedUsers[loggedUsers.length - 1];

// Display user info
document.getElementById("userName").innerText = currentUser.name;
document.getElementById("userEmail").innerText = currentUser.email;
document.getElementById("userRole").innerText = currentUser.role;

// Logout
document.getElementById("logout").addEventListener("click", function(){
    const updatedLogged = loggedUsers.filter(u => u.email !== currentUser.email);
    localStorage.setItem("SchoolManagementLoggedInUsers", JSON.stringify(updatedLogged));
    alert("Logged out successfully!");
    window.location.href = "login.html";
});

// --- Student Management ---
let students = JSON.parse(localStorage.getItem("StudentsData")) || [];

const studentForm = document.getElementById("studentForm");
const studentTableBody = document.getElementById("studentTableBody");

function renderStudents(){
    studentTableBody.innerHTML = "";
    students.forEach((s, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${index+1}</td>
            <td>${s.name}</td>
            <td>${s.age}</td>
            <td>${s.class}</td>
            <td>${s.section}</td>
            <td><button class="delete" data-index="${index}">Delete</button></td>
        `;
        studentTableBody.appendChild(tr);
    });
}

renderStudents();

// Add student
studentForm.addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("studentName").value;
    const age = document.getElementById("studentAge").value;
    const studentClass = document.getElementById("studentClass").value;
    const section = document.getElementById("studentSection").value;

    const newStudent = { name, age, class:studentClass, section };
    students.push(newStudent);
    localStorage.setItem("StudentsData", JSON.stringify(students));

    renderStudents();
    studentForm.reset();
});

// Delete student
studentTableBody.addEventListener("click", function(e){
    if(e.target.classList.contains("delete")){
        const index = e.target.getAttribute("data-index");
        students.splice(index,1);
        localStorage.setItem("StudentsData", JSON.stringify(students));
        renderStudents();
    }
});
