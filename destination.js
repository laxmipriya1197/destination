let places = [
    { img: "dubai.png", name: "Dubai", cost: "₹60,000 – ₹80,000", description: "Modern desert city." },
    { img: "bali.png", name: "Bali", cost: "₹50,000 – ₹70,000", description: "Tropical island." },
    { img: "vietnam.png", name: "Vietnam", cost: "₹45,000 – ₹65,000", description: "Affordable gem." },
    { img: "thailand.png", name: "Thailand", cost: "₹40,000 – ₹60,000", description: "Buzzing." },
    { img: "singapore.png", name: "Singapore", cost: "₹60,000 – ₹85,000", description: "Futuristic city." },
    { img: "maldives.png", name: "Maldives", cost: "₹70,000 – ₹90,000", description: "Paradise islands." },
    { img: "paris.png", name: "Paris", cost: "₹1.2 – ₹1.5 lakhs", description: "The City of Love." },
    { img: "switzerland.png", name: "Switzerland", cost: "₹1.5 – ₹2 lakhs", description: "Scenic country." },
    { img: "turkey.png", name: "Turkey", cost: "₹80,000 – ₹1 lakh", description: "Mix of Europe & Asia." },
    { img: "japan.png", name: "Japan", cost: "₹1 – ₹1.3 lakhs", description: "Blend of tradition & tech." }
];

var destination = document.getElementById("destination");
var search = document.getElementById("search-place");
var searchContainer = document.querySelector(".search");


var sort = document.createElement("div");
sort.className = "sortby";
searchContainer.appendChild(sort);

const label = document.createElement("label");
label.textContent = "Sort by: ";
label.setAttribute("for", "sort");
sort.appendChild(label);

const select = document.createElement("select");
select.id = "sort";
sort.appendChild(select);


const options = [
    { value: "all", text: "All" },
    { value: "asc", text: "Name (A-Z)" },
    { value: "desc", text: "Name (Z-A)" },
    { value: "low", text: "Cost (Low → High)" },
    { value: "high", text: "Cost (High → Low)" }
];

options.forEach(opt => {
    let option = document.createElement("option");
    option.value = opt.value;
    option.textContent = opt.text;
    select.appendChild(option);
});


function extractCost(costStr) {
    let match = costStr.replace(/,/g, "").match(/\d+(\.\d+)?/g);
    if (!match) return 0;
    return parseFloat(match[0]) * (costStr.includes("lakh") ? 100000 : 1);
}

function displayPlaces(list) {
    destination.innerHTML = "";
    list.forEach(place => {
        let box = document.createElement("div");
        box.className = "displayPlaces";

        box.innerHTML = `
      <img src="${place.img}" alt="${place.name}">
      <h2>${place.name}</h2>

      <div class="hidden-info">
        <p><b>Cost:</b> ${place.cost}</p>
        <p>${place.description}</p>
      </div>

      <button onclick="exploreplace('${place.name}')">Explore now</button>
    `;

        destination.appendChild(box);
    });
}


function exploreplace(place) {

    window.location.href = `${place.toLowerCase()}.html?place=${encodeURIComponent(place)}`;
}


search.addEventListener("input", function () {
    const text = search.value.toLowerCase().trim();
    const filtered = places.filter(p => p.name.toLowerCase().includes(text));
    displayPlaces(filtered);
});





select.addEventListener("change", function () {
    let sortedPlaces = [...places];
    if (select.value === "asc") {
        sortedPlaces.sort((a, b) => a.name.localeCompare(b.name));
    } else if (select.value === "desc") {
        sortedPlaces.sort((a, b) => b.name.localeCompare(a.name));
    } else if (select.value === "low") {
        sortedPlaces.sort((a, b) => extractCost(a.cost) - extractCost(b.cost));
    } else if (select.value === "high") {
        sortedPlaces.sort((a, b) => extractCost(b.cost) - extractCost(a.cost));
    }
    displayPlaces(sortedPlaces);
});


displayPlaces(places);