// (function () {
//     const token = sessionStorage.getItem("auth")

//     if (!token) {
//         window.location.href = "index.html"
//         return
//     } 

//     fetch("https://67heisenberg67.pythonanywhere.com/check", {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//             token: token
//         })
//     })
//     .then(response => response.json())
//     .then(data => {
//         if (!data.success) {
//             sessionStorage.removeItem("auth")
//             window.location.href = "index.html"
//         }
//     })
//     .catch(() => {
//         sessionStorage.removeItem("auth")
//         window.location.href = "index.html"
//     })
// })()
