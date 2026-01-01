
const loginBtn = document.getElementById("login");

loginBtn.addEventListener("click", function(e){
    e.preventDefault(); // page reload prevent

    // Fetch current input values on click
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Get all registered users from localStorage
    const users = JSON.parse(localStorage.getItem("SchoolManagementData")) || [];

    // Find user with matching email & password
    const user = users.find(u => u.email === email && u.password === password);

    if(user){
        // Logged-in users array in localStorage
        let loggedUsers = JSON.parse(localStorage.getItem("SchoolManagementLoggedInUsers")) || [];

        // Prevent duplicate login entries
        const alreadyLogged = loggedUsers.find(u => u.email === email);
        if(!alreadyLogged){
            loggedUsers.push(user);
            localStorage.setItem("SchoolManagementLoggedInUsers", JSON.stringify(loggedUsers));
        }

        alert("Login Successful!");
        window.location.href = "main.html"; // Redirect to main page
    } else {
        alert("No user found! Please signup first.");
        window.location.href = "signup.html"; // Redirect to signup page
    }
});
