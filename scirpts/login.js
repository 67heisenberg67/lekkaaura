function login() {
    const pass = document.getElementById("pass").value

    if (pass === "123456") {
        sessionStorage.setItem("auth", "true")
        window.location.href = "gen.html"
    } else {
        alert("no")
    }
}
