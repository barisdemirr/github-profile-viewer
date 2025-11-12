class Base {

    pofileCard = document.querySelector(".profile-card");
    errorBox = document.querySelector(".error-div");


    constructor(username) {
        this.username = username;
    }

    async Query() {
        try {
            const response = await fetch(`https://api.github.com/users/${this.username}`);

            if (!response.ok) {
                throw new Error(`User not defined. State: ${response.status}`);
            }

            const user = await response.json();

            this.UIDesigner(true);
            this.PrintUser(user);

        } catch (error) {
            this.UIDesigner(false, error.message);
        }
    }


    UIDesigner(state, error) {
        if (state) {
            this.pofileCard.classList.add("profile-card--activated");
            this.errorBox.classList.remove("error-div--activated");
        }
        else {
            this.pofileCard.classList.remove("profile-card--activated");
            this.errorBox.classList.add("error-div--activated");
            this.errorBox.children[0].innerHTML = error;
        }
    }


    PrintUser(user) {
        console.log(user);
        let repoList = [];

        fetch(user.repos_url)
            .then(repos => repos.json())
            .then(repos => {
                repos.forEach(repo => {
                    let repoContent = 
                    `<div class="repo-card">
                        <h3>${repo.name}</h3>
                        <p>${repo.language}</p>
                    </div>`;
                    repoList.push(repoContent);
                });
                console.log(repoList);
                document.querySelector(".repo-grid").innerHTML = repoList.join("");
            })

        let cardContent = `<div class="profile-info">
                <img src="${user.avatar_url}" class="profile-picture">

                <h1 class="profile-name">${user.login}</h1>

                <p class="profile-id">${user.id}</p>

                <div class="profile-stats">
                    <span>${user.followers} followers</span>
                    <span>•</span>
                    <span>${user.following} following</span>
                </div>
            </div>

            <hr class="divider">

            <div class="repo-grid">

                

            </div>`;

        this.pofileCard.innerHTML = cardContent;

        
    }

}