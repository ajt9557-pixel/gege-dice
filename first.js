function goToSite() {

    const username = document.getElementById("username").value;

    if (username === "") {

        document.getElementById("result").textContent =
        "Enter your name first!";

        return;
    }

    localStorage.setItem("username", username);

    window.location.href = "dice.html";
}