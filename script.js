
const whatsappNumber = "573171584687";

// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
  });

  document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
    });
  });
}

// WHATSAPP BUTTON
const whatsappMessage =
  "Hello YCB Automobile, I am interested in your vehicles. Please send me more information.";

const whatsappLink =
  "https://wa.me/" + whatsappNumber +
  "?text=" + encodeURIComponent(whatsappMessage);

const whatsappButton = document.createElement("a");

whatsappButton.href = whatsappLink;
whatsappButton.target = "_blank";
whatsappButton.rel = "noopener noreferrer";
whatsappButton.className = "whatsapp-float";
whatsappButton.innerHTML =
  '<span style="font-size:20px">☏</span> WhatsApp';

document.body.appendChild(whatsappButton);

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const fields = this.querySelectorAll("input, textarea");

    const message =
      "Hello YCB Automobile!\n" +
      "Name: " + fields[0].value + "\n" +
      "Email: " + fields[1].value + "\n" +
      "Country: " + fields[2].value + "\n" +
      "Vehicle: " + fields[3].value + "\n" +
      "Message: " + fields[4].value;

    document.getElementById("formMessage").textContent =
      "Opening WhatsApp...";

    window.open(
      "https://wa.me/" + whatsappNumber +
      "?text=" + encodeURIComponent(message),
      "_blank"
    );
  });
}


// VEHICLE SEARCH AND FILTERS

const vehicleSearch = document.getElementById("vehicleSearch");
const brandFilter = document.getElementById("brandFilter");
const budgetFilter = document.getElementById("budgetFilter");

function filterVehicles() {
  const searchValue = vehicleSearch.value.toLowerCase().trim();
  const brandValue = brandFilter.value;
  const budgetValue = budgetFilter.value;

  document.querySelectorAll(".vehicle-card").forEach(card => {
    const text = card.textContent.toLowerCase();
    const brand = card.dataset.brand || "Other";
    const price = Number(card.dataset.price || 0);

    const matchesSearch = text.includes(searchValue);

    const matchesBrand =
      brandValue === "all" ||
      brand === brandValue;

    let matchesBudget = true;

    if (budgetValue === "under5000") {
      matchesBudget = price > 0 && price < 5000;
    } else if (budgetValue === "5000-9999") {
      matchesBudget = price >= 5000 && price <= 9999;
    } else if (budgetValue === "10000-14999") {
      matchesBudget = price >= 10000 && price <= 14999;
    } else if (budgetValue === "15000-24999") {
      matchesBudget = price >= 15000 && price <= 24999;
    } else if (budgetValue === "25000plus") {
      matchesBudget = price >= 25000;
    }

    card.style.display =
      matchesSearch && matchesBrand && matchesBudget
        ? ""
        : "none";
  });
}

if (vehicleSearch && brandFilter && budgetFilter) {
  vehicleSearch.addEventListener("input", filterVehicles);
  brandFilter.addEventListener("change", filterVehicles);
  budgetFilter.addEventListener("change", filterVehicles);
}
const contactForm = document.getElementById("contactForm");