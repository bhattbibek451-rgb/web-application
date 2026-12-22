
const openLoginBtn = document.getElementById("topLoginBtn");
const modalOverlay = document.getElementById("modalOverlay");
const loginForm = document.getElementById("loginForm");

const boxes = document.querySelectorAll(".colorBox");

// Store the original background color
const originalColor = "#f5f4fb";

// Open Login Popup
openLoginBtn.addEventListener("click", function () {
    modalOverlay.style.display = "flex";
});

// Close Login Popup after submitting
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    modalOverlay.style.display = "none";
    loginForm.reset();
});

// Close Popup when clicking outside the login box
modalOverlay.addEventListener("click", function (event) {
    if (event.target === modalOverlay) {
        modalOverlay.style.display = "none";
    }
});

// Change Page Background when Hovering
boxes.forEach(function (box) {

    box.addEventListener("mouseenter", function () {

        const targetColor = box.getAttribute("data-color");

        document.body.style.backgroundColor = targetColor;

        // Change text color for better visibility
        if (targetColor === "yellow") {
            box.style.color = "black";
        } else {
            box.style.color = "white";
        }

    });

    // Restore Original Background when Cursor Leaves
    box.addEventListener("mouseleave", function () {

        document.body.style.backgroundColor = originalColor;

        box.style.color = "black";

    });

});
