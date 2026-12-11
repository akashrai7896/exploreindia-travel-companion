
// ========================================
// 1. DESTINATION DATA
// ========================================

const destinations = [
    {
        id: "kalpa",
        name: "Kalpa",
        category: "Mountains",
        location: "Kinnaur, Himachal Pradesh",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        description: "A peaceful Himalayan village known for beautiful mountain views and apple orchards.",
        highlights: ["Kinnaur Kailash views", "Roghi Village", "Local culture"],
        bestTime: "April to June and September to October",
        safety: "Check road and weather conditions before travelling. Winter roads may be affected by snow.",
        dailyCosts: {
            budget: 1200,
            standard: 2200,
            comfort: 3500
        }
    },
    {
        id: "chitkul",
        name: "Chitkul",
        category: "Mountains",
        location: "Sangla Valley, Himachal Pradesh",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
        description: "A scenic mountain village known for its peaceful atmosphere and beautiful valley views.",
        highlights: ["Baspa River", "Village walk", "Mountain scenery"],
        bestTime: "May to October",
        safety: "Check road accessibility and weather updates. Carry warm clothes, especially in colder months.",
        dailyCosts: {
            budget: 1400,
            standard: 2400,
            comfort: 3800
        }
    },
    {
        id: "meghalaya",
        name: "Meghalaya",
        category: "Nature",
        location: "Northeast India",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
        description: "A beautiful region famous for green hills, waterfalls, caves and natural landscapes.",
        highlights: ["Waterfalls", "Living root bridges", "Green landscapes"],
        bestTime: "October to April",
        safety: "Check rainfall and local travel conditions before visiting waterfalls and remote areas.",
        dailyCosts: {
            budget: 1600,
            standard: 2800,
            comfort: 4500
        }
    },
    {
        id: "jaipur",
        name: "Jaipur",
        category: "Culture",
        location: "Rajasthan",
        image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a",
        description: "The Pink City is known for its forts, palaces, traditional markets and rich history.",
        highlights: ["Hawa Mahal", "Amber Fort", "City Palace"],
        bestTime: "October to March",
        safety: "Stay hydrated, use trusted transport and take care of belongings in crowded places.",
        dailyCosts: {
            budget: 1300,
            standard: 2300,
            comfort: 4000
        }
    }
];


// ========================================
// 2. SELECT HTML ELEMENTS
// ========================================

const destinationList = document.getElementById("destination-list");
const plannerContent = document.getElementById("planner-content");
const savedList = document.getElementById("saved-list");


// ========================================
// 3. LOCAL STORAGE
// ========================================

const STORAGE_KEY = "exploreIndiaSavedPlaces";

function loadSavedPlaces() {
    try {
        const storedData = localStorage.getItem(STORAGE_KEY);

        if (!storedData) {
            return [];
        }

        const parsedData = JSON.parse(storedData);

        if (!Array.isArray(parsedData)) {
            return [];
        }

        return parsedData.filter(id =>
            destinations.some(place => place.id === id)
        );

    } catch (error) {
        console.error("Unable to load saved places:", error);
        return [];
    }
}

let savedPlaces = loadSavedPlaces();

function savePlacesToStorage() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(savedPlaces)
        );
    } catch (error) {
        console.error("Unable to save places:", error);
        alert("Your browser could not save this data.");
    }
}


// ========================================
// 4. CREATE DESTINATION CARD
// ========================================

function createDestinationCard(place) {

    const isSaved = savedPlaces.includes(place.id);

    return `
        <article class="destination-card">

            <img
                src="${place.image}"
                alt="${place.name}"
                loading="lazy"
            >

            <div class="card-content">

                <h3>${place.name}</h3>

                <p>${place.location}</p>

                <p>${place.description}</p>

                <div class="card-actions">

                    <button
                        type="button"
                        data-action="details"
                        data-id="${place.id}"
                    >
                        View Details
                    </button>

                    <button
                        type="button"
                        data-action="save"
                        data-id="${place.id}"
                    >
                        ${isSaved ? "♥ Saved" : "♡ Save"}
                    </button>

                </div>

            </div>

        </article>
    `;
}


// ========================================
// 5. DISPLAY DESTINATIONS
// ========================================

function displayDestinations(category = "All") {

    const filteredPlaces = category === "All"
        ? destinations
        : destinations.filter(place =>
            place.category === category
        );

    if (filteredPlaces.length === 0) {
        destinationList.innerHTML =
            "<p>No destinations found.</p>";
        return;
    }

    destinationList.innerHTML = filteredPlaces
        .map(place => createDestinationCard(place))
        .join("");
}


// ========================================
// 6. CATEGORY FILTERS
// ========================================

const filterContainer = document.createElement("div");

filterContainer.className = "filter-bar";

const categories = [
    "All",
    "Mountains",
    "Nature",
    "Culture"
];

filterContainer.innerHTML = categories
    .map(category => `
        <button
            type="button"
            class="filter-btn ${category === "All" ? "active" : ""}"
            data-category="${category}"
        >
            ${category}
        </button>
    `)
    .join("");

destinationList.parentElement.insertBefore(
    filterContainer,
    destinationList
);

filterContainer.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-category]");

    if (!button) {
        return;
    }

    const selectedCategory = button.dataset.category;

    filterContainer
        .querySelectorAll(".filter-btn")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    displayDestinations(selectedCategory);
});


// ========================================
// 7. SAVE AND UNSAVE DESTINATIONS
// ========================================

function toggleSavedPlace(id) {

    if (savedPlaces.includes(id)) {

        savedPlaces = savedPlaces.filter(
            savedId => savedId !== id
        );

    } else {

        savedPlaces.push(id);

    }

    savePlacesToStorage();

    displayDestinations(
        filterContainer.querySelector(".active").dataset.category
    );

    displaySavedPlaces();
}


// ========================================
// 8. DISPLAY SAVED DESTINATIONS
// ========================================

function displaySavedPlaces() {

    const places = destinations.filter(place =>
        savedPlaces.includes(place.id)
    );

    if (places.length === 0) {

        savedList.innerHTML =
            "<p>You have not saved any destinations yet.</p>";

        return;
    }

    savedList.innerHTML = places
        .map(place => createDestinationCard(place))
        .join("");
}


// ========================================
// 9. DESTINATION DETAILS POPUP
// ========================================

const detailsDialog = document.createElement("dialog");

detailsDialog.className = "destination-dialog";

detailsDialog.innerHTML = `
    <div id="dialog-content"></div>

    <button
        type="button"
        id="close-dialog"
        class="close-dialog"
    >
        Close
    </button>
`;

document.body.appendChild(detailsDialog);

function showDestinationDetails(id) {

    const place = destinations.find(
        destination => destination.id === id
    );

    if (!place) {
        return;
    }

    const dialogContent = document.getElementById("dialog-content");

    dialogContent.innerHTML = `
        <h2>${place.name}</h2>

        <p><strong>Location:</strong> ${place.location}</p>

        <p>${place.description}</p>

        <h3>Highlights</h3>

        <ul>
            ${place.highlights
                .map(item => `<li>${item}</li>`)
                .join("")}
        </ul>

        <p>
            <strong>Best Time to Visit:</strong>
            ${place.bestTime}
        </p>

        <p>
            <strong>Safety Tip:</strong>
            ${place.safety}
        </p>
    `;

    detailsDialog.showModal();
}

document.getElementById("close-dialog")
    .addEventListener("click", function() {
        detailsDialog.close();
    });

detailsDialog.addEventListener("click", function(event) {

    if (event.target === detailsDialog) {
        detailsDialog.close();
    }

});


// ========================================
// 10. HANDLE CARD BUTTON CLICKS
// ========================================

function handleCardClick(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const action = button.dataset.action;
    const id = button.dataset.id;

    if (action === "save") {
        toggleSavedPlace(id);
    }

    if (action === "details") {
        showDestinationDetails(id);
    }
}

destinationList.addEventListener("click", handleCardClick);
savedList.addEventListener("click", handleCardClick);


// ========================================
// 11. CREATE TRIP PLANNER FORM
// ========================================

plannerContent.innerHTML = `

    <form id="trip-form" class="planner-form">

        <label for="trip-destination">
            Select Destination
        </label>

        <select id="trip-destination" required>

            <option value="">Choose a destination</option>

            ${destinations.map(place => `
                <option value="${place.id}">
                    ${place.name}
                </option>
            `).join("")}

        </select>


        <label for="trip-days">
            Number of Days
        </label>

        <input
            type="number"
            id="trip-days"
            min="1"
            max="30"
            value="3"
            required
        >


        <label for="trip-travellers">
            Number of Travellers
        </label>

        <input
            type="number"
            id="trip-travellers"
            min="1"
            max="10"
            value="1"
            required
        >


        <label for="trip-style">
            Travel Style
        </label>

        <select id="trip-style" required>

            <option value="budget">Budget</option>

            <option value="standard" selected>
                Standard
            </option>

            <option value="comfort">Comfort
            </option>

        </select>


        <button type="submit">
            Calculate Estimated Budget
        </button>

    </form>

    <div id="budget-result" aria-live="polite"></div>

    <p class="budget-note">
        Note: This is an indicative estimate for learning purposes.
        Actual travel costs may vary. Intercity transport is not included.
    </p>

`;


// ========================================
// 12. CALCULATE TRIP BUDGET
// ========================================

const tripForm = document.getElementById("trip-form");

tripForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const destinationId =
        document.getElementById("trip-destination").value;

    const days = Number(
        document.getElementById("trip-days").value
    );

    const travellers = Number(
        document.getElementById("trip-travellers").value
    );

    const travelStyle =
        document.getElementById("trip-style").value;


    const place = destinations.find(
        destination => destination.id === destinationId
    );

    if (!place || days < 1 || days > 30 ||
        travellers < 1 || travellers > 10) {

        alert("Please enter valid trip details.");
        return;
    }


    const dailyCost = place.dailyCosts[travelStyle];

    const totalBudget = dailyCost * days * travellers;

    const budgetPerPerson = dailyCost * days;


    const budgetResult = document.getElementById("budget-result");

    budgetResult.innerHTML = `

        <div class="budget-output">

            <h3>Estimated Trip Budget</h3>

            <p><strong>Destination:</strong> ${place.name}</p>

            <p><strong>Days:</strong> ${days}</p>

            <p><strong>Travellers:</strong> ${travellers}</p>

            <p><strong>Travel Style:</strong> ${travelStyle}</p>

            <h2>₹${totalBudget.toLocaleString("en-IN")}</h2>

            <p>
                Estimated cost per person:
                ₹${budgetPerPerson.toLocaleString("en-IN")}
            </p>

        </div>

    `;

});


// ========================================
// 13. INITIALIZE WEBSITE
// ========================================

displayDestinations();
displaySavedPlaces();
