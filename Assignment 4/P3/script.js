function getUniversities(event) {
    event.preventDefault(); // stops page reload

    const country = document.getElementById("country").value.trim();
    const list = document.getElementById("universityList");
    list.innerHTML = "";

    fetch(`http://universities.hipolabs.com/search?country=${country}`)
        .then(response => response.json())
        .then(data => {
            if (data.length === 0) {
                list.innerHTML = "<li>No universities found</li>";
                return;
            }

            data.forEach(university => {
                const li = document.createElement("li");
                li.textContent = university.name;
                list.appendChild(li);
            });
        })
        .catch(error => {
            console.error("Error:", error);
        });
}
