// Screen aur saray buttons ko select karna
let screen = document.querySelector(".search");
let buttons = document.querySelectorAll(".h2");

// Har button par click event lagana
buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        let value = button.innerText;

        if (value === "AC") {
            // Screen clear karne ke liye
            screen.innerText = "";
        } 
        else if (value === "=") {
            // Calculation karne ke liye
            try {
                if (screen.innerText !== "") {
                    screen.innerText = eval(screen.innerText);
                }
            } catch (error) {
                screen.innerText = "Error";
            }
        } 
        else {
            // Agar pehle Error likha ho to usay hata kar naya number likhe
            if (screen.innerText === "Error") {
                screen.innerText = "";
            }
            screen.innerText += value;
        }
    });
});