function fetchRepos() {
    const username = document.getElementById("username").value.trim();
    const tableBody = document.querySelector("#repoTable tbody");

    tableBody.innerHTML = "";

    if (username === "") {
        alert("Please enter a GitHub username");
        return;
    }

    fetch(`https://api.github.com/users/${username}/repos`)
        .then(response => {
            if (!response.ok) {
                throw new Error("User not found");
            }
            return response.json();
        })
        .then(repos => {
            repos.forEach((repo, index) => {
                const row = `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${repo.name}</td>
                        <td>${repo.language ?? "N/A"}</td>
                        <td>
                            <a href="${repo.html_url}" target="_blank">
                                Visit
                            </a>
                        </td>
                    </tr>
                `;
                tableBody.innerHTML += row;
            });
        })
        .catch(error => {
            alert(error.message);
        });
}
