class Base {

    constructor(username) {
        this.username = username;
    }

    async Query() {
        try {
            const response = await fetch(`https://api.github.com/users/${this.username}`);

            if (!response.ok) {
                throw new Error(`Kullanıcı bulunamadı. Statü: ${response.status}`);
            }

            const user = await response.json();

            console.log(user);
            document.querySelector("#profile").src = user.avatar_url;

        } catch (error) {
            console.error('Bir hata oluştu:', error.message);
        }
    }
}