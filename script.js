const foodImage = document.getElementById("foodImage");
const foodBtn = document.getElementById("foodBtn");
const loadingContainer = document.getElementById("loadingContainer");



async function fetchFood() {

    try {

        loadingContainer.style.display = "block";
        foodImage.style.display = "none";

        const response = await fetch(
            "https://foodish-api.com/api/"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch food image");
        }

        const data = await response.json();

        foodImage.src = data.image;

        foodImage.onload = () => {
            loadingContainer.style.display = "none";
            foodImage.style.display = "block";
        };

    } catch (error) {
        loadingContainer.textContent = error.message;
    }
}

foodBtn.addEventListener("click", fetchFood);

fetchFood();