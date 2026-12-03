
// REGISTER USER
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get form values
        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("registerMessage");

        // Check password match
        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            message.style.color = "red";
            return;
        }

        // Get existing users
        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Check duplicate email
        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            message.textContent = "Email is already registered!";
            message.style.color = "red";
            return;
        }

        // Create new user
        const newUser = {
            name: name,
            email: email,
            password: password
        };

        // Save user
        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        message.textContent = "Registration successful!";
        message.style.color = "green";

        // Redirect to login page
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1000);

    });

}


// LOGIN USER
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get login values
        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const message = document.getElementById("loginMessage");

        // Get registered users
        const users = JSON.parse(localStorage.getItem("users")) || [];

        // Find matching user
        const validUser = users.find(user =>
            user.email === email && user.password === password
        );

        if (validUser) {

            // Save logged-in user
            localStorage.setItem("loggedInUser", JSON.stringify({
                name: validUser.name,
                email: validUser.email
            }));

            message.textContent = "Login successful!";
            message.style.color = "green";

            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = "index.html";
            }, 1000);

        } else {

            message.textContent = "Invalid email or password!";
            message.style.color = "red";

        }

    });

}
