document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("greetBtn");
    if (button) {
        button.addEventListener("click", () => {
            alert("You clicked the button! Have a great day 😊");
        });
    }
});
