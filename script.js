function login() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {

        document.getElementById("message").innerText = "Login Successful";

        window.location.href = "dashboard.html";

    }
    else {

        document.getElementById("message").innerText = "Invalid Username or Password";

    }

}