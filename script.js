/* =====================================================
   PART 1: ELEMENTS FROM THE SEARCH BAR (explore.html)
   On other pages these are empty, because
   those pages have no search bar.
   ===================================================== */

const searchInput = document.querySelector(".flight-search input[type='text']");
const dateInput = document.querySelector(".flight-search input[type='date']");
const dropdowns = document.querySelectorAll(".flight-search select");
const regionSelect = dropdowns[0];
const passengerSelect = dropdowns[1];
const searchButton = document.querySelector(".search-btn");
const cardRow = document.querySelector(".row-1");


/* =====================================================
   PART 2: BOOK FLIGHT BUTTONS
   (explore.html and destination.html)
   ===================================================== */

function connectBookButtons() {
  const buttons = document.querySelectorAll(".destination-info button");

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].onclick = function () {
      // find the card of the clicked button, then read its heading
      const card = buttons[i].closest(".destination-card");
      const name = card.querySelector("h3").textContent;

      let date = "";
      let passengers = 1;

      // only explore.html has these two boxes
      if (dateInput != null) {
        date = dateInput.value;
      }
      if (passengerSelect != null) {
        passengers = parseInt(passengerSelect.value);   // "2 Passengers" becomes 2
      }

      // save the values so booking.html can read them
      localStorage.setItem("destination", name);
      localStorage.setItem("date", date);
      localStorage.setItem("passengers", passengers);

      window.location.href = "booking.html";
    };
  }
}

connectBookButtons();


/* =====================================================
   PART 3: SEARCH BAR (explore.html)
   ===================================================== */

const allDestinations = [
  { name: "Dubai", country: "United Arab Emirates", desc: "Experience luxury, adventure and breathtaking skyscrapers.", img: "./images/dubai.jpg", region: "Middle East" },
  { name: "Turkey", country: "Türkiye", desc: "Explore beautiful architecture, culture and history.", img: "./images/turkey.jfif", region: "Middle East" },
  { name: "Saudi Arabia", country: "Kingdom of Saudi Arabia", desc: "Discover incredible destinations and unforgettable experiences.", img: "./images/saudia.jpg", region: "Middle East" },
  { name: "New York", country: "United States", desc: "Explore iconic skylines, vibrant culture and endless city life.", img: "./images/newyork.jpg", region: "America" },
  { name: "China", country: "People's Republic of China", desc: "Discover ancient heritage, modern cities and rich traditions.", img: "./images/china.jfif", region: "Asia" },
  { name: "Japan", country: "Land of the Rising Sun", desc: "Experience tradition, technology and stunning mountain scenery.", img: "./images/japan.jfif", region: "Asia" },
  { name: "Paris", country: "France", desc: "Experience world-class art, romantic charm, and iconic landmarks.", img: "./images/paris.jpg", region: "Europe" },
  { name: "London", country: "United Kingdom", desc: "Explore royal heritage, historic architecture, and vibrant culture.", img: "./images/london.jpg", region: "Europe" },
  { name: "Maldives", country: "Republic of Maldives", desc: "Relax on pristine white beaches surrounded by crystal-clear turquoise waters.", img: "./images/maldives.webp", region: "Asia" }
];

// show the given destinations as cards
function showCards(list) {
  if (list.length == 0) {
    cardRow.innerHTML = "<p>No destinations found.</p>";
    return;
  }

  let html = "";

  for (let i = 0; i < list.length; i++) {
    const place = list[i];

    html += `
      <div class="destination-card">
        <img src="${place.img}" alt="${place.name}">
        <div class="destination-info">
          <h3>${place.name}</h3> <br>
          <p>${place.country}</p> <br>
          <p>${place.desc}</p>
          <button>Book Flight →</button>
        </div>
      </div>`;
  }

  cardRow.innerHTML = html;
  connectBookButtons();   // the new buttons need to work too
}

// find the destinations that match the search
function filterCards() {
  const text = searchInput.value.toLowerCase().trim();
  const region = regionSelect.value;

  // empty search: show the first 3 again
  if (text == "" && region == "All Regions") {
    showCards([allDestinations[0], allDestinations[1], allDestinations[2]]);
    return;
  }

  const result = [];

  for (let i = 0; i < allDestinations.length; i++) {
    const place = allDestinations[i];
    const words = (place.name + " " + place.country).toLowerCase();

    const textMatches = words.includes(text);
    const regionMatches = region == "All Regions" || place.region == region;

    if (textMatches && regionMatches) {
      result.push(place);
    }
  }

  showCards(result);
}

if (searchButton != null && cardRow != null) {
  searchInput.oninput = filterCards;     // while typing
  regionSelect.onchange = filterCards;   // when region changes
  searchButton.onclick = filterCards;    // when button is clicked

  // block past dates
  dateInput.min = new Date().toLocaleDateString("en-CA");   // YYYY-MM-DD
}


/* =====================================================
   PART 4: BOOKING PAGE (booking.html)
   details -> seats -> payment -> confirmation
   ===================================================== */

if (document.querySelector("#seats") != null) {

  // 1. get the saved values
  const destination = localStorage.getItem("destination") || "your destination";
  const dateBox = document.querySelector("#travel-date");
  const countBox = document.querySelector("#passenger-count");
  const seatsDiv = document.querySelector("#seats");
  const fare = 100000;   // price for one passenger

  dateBox.value = localStorage.getItem("date") || "";
  countBox.value = localStorage.getItem("passengers") || "1";
  document.querySelector("#info").textContent = "Flight to " + destination;

  const today = new Date().toLocaleDateString("en-CA");
  dateBox.min = today;
  document.querySelector("#expiry").min = today.slice(0, 7);   // year and month only


  // 2. show one step and hide the others
  function showStep(number) {
    const titles = ["Passenger Details", "Select Your Seats", "Payment", "Thank You"];
    document.querySelector("#title").textContent = titles[number];

    const steps = document.querySelectorAll(".step");
    for (let i = 0; i < steps.length; i++) {
      if (i == number) {
        steps[i].classList.remove("hidden");
      } else {
        steps[i].classList.add("hidden");
      }
    }

    const labels = document.querySelectorAll(".steps span");
    for (let i = 0; i < labels.length; i++) {
      if (i == number) {
        labels[i].classList.add("active");
      } else {
        labels[i].classList.remove("active");
      }
    }
  }


  // 3. make input boxes for each passenger
  function showPassengers() {
    let html = "";

    for (let i = 1; i <= Number(countBox.value); i++) {
      html += `
        <h3>Passenger ${i}</h3>
        <label>Full Name <input type="text" class="p-name" required></label>
        <div class="field-row">
          <label>Passport Number <input type="text" required></label>
          <label>Date of Birth <input type="date" max="${today}" required></label>
        </div>`;
    }

    document.querySelector("#passenger-fields").innerHTML = html;
  }


  // 4. get the booked seats of this destination and date
  function getBookedSeats() {
    const saved = localStorage.getItem("booked_" + destination + "_" + dateBox.value);

    if (saved == null) {
      return [];
    }
    return JSON.parse(saved);   // turns saved text back into a list
  }


  // 5. make 30 seats
  function showSeats() {
    const booked = getBookedSeats();
    seatsDiv.innerHTML = "";

    for (let i = 1; i <= 30; i++) {
      const seat = document.createElement("button");
      seat.type = "button";
      seat.textContent = i;
      seat.className = "seat";

      if (booked.includes(i)) {
        seat.classList.add("booked");
        seat.disabled = true;
      }

      seat.onclick = function () {
        seat.classList.toggle("selected");   // select or unselect

        const total = document.querySelectorAll("#seats .selected").length;
        if (total > Number(countBox.value)) {
          seat.classList.remove("selected");
          alert("You can only select " + countBox.value + " seat(s).");
        }
      };

      seatsDiv.appendChild(seat);
    }
  }


  // 6. get the selected seat numbers
  function getSelectedSeats() {
    const selected = document.querySelectorAll("#seats .selected");
    const numbers = [];

    for (let i = 0; i < selected.length; i++) {
      numbers.push(Number(selected[i].textContent));
    }
    return numbers;
  }


  // 7. text for the summary and the ticket
  function tripText() {
    const nameBoxes = document.querySelectorAll(".p-name");
    const names = [];

    for (let i = 0; i < nameBoxes.length; i++) {
      names.push(nameBoxes[i].value);
    }

    const total = fare * Number(countBox.value);

    // join(", ") turns a list into text with commas
    return "Destination: " + destination +
      "\nDate: " + dateBox.value +
      "\nPassengers: " + names.join(", ") +
      "\nSeats: " + getSelectedSeats().join(", ") +
      "\nTotal: PKR " + total.toLocaleString();
  }


  // 8. buttons
  countBox.onchange = showPassengers;

  // details -> seats
  document.querySelector("#details-form").onsubmit = function (event) {
    event.preventDefault();   // stop the page from reloading
    showSeats();
    showStep(1);
  };

  // seats -> payment
  document.querySelector("#to-payment").onclick = function () {
    if (getSelectedSeats().length != Number(countBox.value)) {
      alert("Please select " + countBox.value + " seat(s).");
      return;
    }
    document.querySelector("#summary").textContent = tripText();
    showStep(2);
  };

  // payment -> confirmation
  document.querySelector("#payment-form").onsubmit = function (event) {
    event.preventDefault();

    // add the new seats to the booked list and save it
    const allBooked = getBookedSeats().concat(getSelectedSeats());   // joins two lists
    localStorage.setItem("booked_" + destination + "_" + dateBox.value, JSON.stringify(allBooked));

    document.querySelector("#ticket").textContent = tripText();
    showStep(3);
  };

  // back buttons
  const backButtons = document.querySelectorAll(".back");
  for (let i = 0; i < backButtons.length; i++) {
    backButtons[i].onclick = function () {
      showStep(Number(backButtons[i].dataset.step));   // reads data-step from the HTML
    };
  }


  // 9. start the page
  showPassengers();
  showStep(0);
}