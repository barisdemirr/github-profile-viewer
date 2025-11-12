const searchInput = document.querySelector("#search-input");


// EVENTS

searchInput.addEventListener("keyup", e => {
    if (e.key === "Enter") {
        const user = new User(e.target.value);
        user.Query();
    }
})