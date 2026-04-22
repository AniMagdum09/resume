function fetchStates() {
    fetch("https://countriesnow.space/api/v0.1/countries/states")
        .then(response => response.json())
        .then(data => {
            const countryData = data.data.find(
                country => country.name === "India"
            );

            const stateList = document.getElementById("stateList");
            stateList.innerHTML = "";

            countryData.states.forEach(state => {
                const li = document.createElement("li");
                li.textContent = state.name;
                stateList.appendChild(li);
            });
        })
        .catch(error => {
            console.error("Error fetching data:", error);
        });
}
