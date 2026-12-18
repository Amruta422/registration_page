
document.getElementById("loginForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const userId = document.getElementById("userId").value;
    const password = document.getElementById("password").value;

    const response = await fetch("/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId: userId,
            password: password
        })
    });

    const result = await response.json();

    document.getElementById("message").innerText = result.message;

    if (result.message === "Login successful") {
        window.location.href = "home.html";
    }

});
