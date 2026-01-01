const signupBtn = document.getElementById("signup");

signupBtn.addEventListener("click", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    let users = JSON.parse(localStorage.getItem("SchoolManagementData")) || [];

    const existingUser = users.find(u => u.email === email);

    if(existingUser){
        alert("User already exists! Try to login.");
        window.location.href = "login.html";
    } else {
        const newUser = {
            name: name,
            email: email,
            password: password,
            role: role
        };

        users.push(newUser);
        localStorage.setItem("SchoolManagementData", JSON.stringify(users));

        alert("Signup successful! Please login.");
        window.location.href = "login.html";
    }
});