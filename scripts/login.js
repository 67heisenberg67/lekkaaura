function login() {
    const pass = document.getElementById("pass").value

    fetch("https://67heisenberg67.pythonanywhere.com/verify", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            code: pass
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log(data)

        if (data.success) {
            sessionStorage.setItem("auth", data.token)
            window.location.href = "gen.html"
        } else {
            alert("no")
        }
    })
    .catch(error => {
        console.log(error)
        alert("no")
    })
}
