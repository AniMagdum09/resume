function checkUsername() {
    const username = document.getElementById("username").value.trim();
    const result = document.getElementById("result");

    result.textContent = "";

    if (username === "") {
        result.textContent = "Username cannot be empty";
        result.style.color = "orange";
        return;
    }

    fetch(`https://api.github.com/users/${username}`)
        .then(response => {
            if (response.status === 200) {
                result.textContent = "✅ Valid GitHub username";
                result.style.color = "green";
            } else if (response.status === 404) {
                result.textContent = "❌ Invalid GitHub username";
                result.style.color = "red";
            } else {
                result.textContent = "⚠️ Error checking username";
                result.style.color = "orange";
            }
        })
        .catch(error => {
            result.textContent = "Network error";
            result.style.color = "red";
        });
}
