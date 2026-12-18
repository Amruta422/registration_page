
document.getElementById("registerForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const userId = document.getElementById("userId").value;
    const name = document.getElementById("name").value;
    const password = document.getElementById("password").value;

    const response = await fetch("/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ userId, name, password })
    });

    const result = await response.json();

    document.getElementById("message").innerText = result.message;

    if (result.message === "Registration successful") {
        window.location.href = "login.html";
    }

});
