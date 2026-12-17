

const recommendationForm = document.getElementById("recommendation-form");

const recommendationList = document.getElementById("recommendation-list");

const popup = document.getElementById("popup");

const closePopup = document.getElementById("close-popup");

// Display popup

function showPopup() {

    popup.style.display = "flex";

}

// Close popup

function hidePopup() {

    popup.style.display = "none";

}

// Submit recommendation

recommendationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const recommendationText =

        document.getElementById("new-recommendation").value.trim();

    if (recommendationText === "") {

        return;

    }

    // Create new recommendation card

    const newCard = document.createElement("div");

    newCard.className = "recommendation-card";

    const paragraph = document.createElement("p");

    paragraph.textContent = recommendationText;

    newCard.appendChild(paragraph);

    // Append without deleting existing recommendations

    recommendationList.appendChild(newCard);

    // Clear form

    recommendationForm.reset();

    // Show popup only after successful addition

    showPopup();

});

// Close popup on button click

closePopup.addEventListener("click", hidePopup);

