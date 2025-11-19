// Show current time
function updateTime() {
    let now = new Date();
    document.getElementById("currentTime").innerText = now.toString();
}
updateTime();

// Form Validation
document.getElementById("message-section").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let msg = document.getElementById("userMessage").value;

    if (name === "" || email === "" || phone === "" || msg === "") {
        alert("All fields must be filled!");
        return;
    }

    // Display results
    document.getElementById("resultName").innerText = name;
    document.getElementById("resultEmail").innerText = email;
    document.getElementById("resultPhone").innerText = phone;
    document.getElementById("resultMessage").innerText = msg;

    // Welcome Name on hero banner
    document.getElementById("welcomeText").innerText = `Hi ${name}, Welcome To Website`;
});
