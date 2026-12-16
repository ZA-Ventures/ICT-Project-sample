/* TechFix - JavaScript only (no server, no database).
   Section 1: theme, Section 2: service filtering, Section 3: estimator,
   Section 4: repair request and enquiry form validation. */

// Sample prices in Pakistani rupees. A blank price means the service is unavailable.
const prices = {
  laptop: { screen:12000, battery:5500, software:2000, keyboard:4500, storage:6500, diagnostic:1500 },
  mobile: { screen:6500, battery:3000, software:1500, charging:2500, diagnostic:1000 },
  desktop: { software:2500, cleaning:1800, storage:7000, diagnostic:1800 }
};
const serviceNames = {
  screen:"Screen replacement", battery:"Battery replacement", software:"Software installation",
  keyboard:"Keyboard replacement", storage:"Storage upgrade", diagnostic:"Hardware diagnostics",
  charging:"Charging port repair", cleaning:"Desktop cleaning"
};
const deviceNames = { laptop:"Laptop", mobile:"Mobile phone", desktop:"Desktop computer" };

function currency(price) {
  return "PKR " + price.toLocaleString("en-PK");
}

// 1. Dark/light mode. Only the theme preference is stored on the current device.
const themeButton = document.querySelector("#themeToggle");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (themeButton) {
    themeButton.textContent = theme === "dark" ? "☀" : "☾";
    themeButton.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    themeButton.title = themeButton.getAttribute("aria-label");
    themeButton.setAttribute("aria-pressed", String(theme === "dark"));
  }
}
let savedTheme = "light";
try { savedTheme = localStorage.getItem("techfix-theme") || "light"; } catch (error) { /* storage unavailable */ }
// Pass the theme through internal links when opening HTML files directly.
// Some browsers isolate localStorage for each file:// page.
const themeFromURL = new URLSearchParams(window.location.search).get("theme");
if (themeFromURL === "dark" || themeFromURL === "light") savedTheme = themeFromURL;
applyTheme(savedTheme);
document.addEventListener("click", function (event) {
  const link = event.target.closest("a[href]");
  if (link && window.location.protocol === "file:") {
    const target = new URL(link.href, window.location.href);
    if (target.protocol === "file:" && target.pathname.endsWith(".html") &&
        target.pathname !== window.location.pathname) {
      target.searchParams.set("theme", document.documentElement.dataset.theme);
      link.href = target.href;
    }
  }
});
if (themeButton) {
  themeButton.addEventListener("click", function () {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    if (window.location.protocol === "file:") {
      try {
        const current = new URL(window.location.href);
        current.searchParams.set("theme", nextTheme);
        history.replaceState(null, "", current.href);
      } catch (error) { /* file URL restrictions */ }
    }
    try { localStorage.setItem("techfix-theme", nextTheme); } catch (error) { /* keep current page theme */ }
  });
}

// The local Bootstrap bundle is used normally. These small helpers also support offline viewing.
if (typeof bootstrap === "undefined") {
  const navButton = document.querySelector(".navbar-toggler");
  if (navButton) {
    navButton.addEventListener("click", function () {
      const menu = document.querySelector("#mainNavbar");
      const opened = menu.classList.toggle("show");
      navButton.setAttribute("aria-expanded", String(opened));
    });
  }
  document.querySelectorAll(".accordion-button").forEach(function (button) {
    button.addEventListener("click", function () {
      const panel = document.querySelector(button.dataset.bsTarget);
      const shouldOpen = !panel.classList.contains("show");
      document.querySelectorAll(".accordion-collapse").forEach(function (item) { item.classList.remove("show"); });
      document.querySelectorAll(".accordion-button").forEach(function (item) {
        item.classList.add("collapsed"); item.setAttribute("aria-expanded","false");
      });
      if (shouldOpen) {
        panel.classList.add("show"); button.classList.remove("collapsed"); button.setAttribute("aria-expanded","true");
      }
    });
  });
}

// 2. Search and filter the service cards.
const searchInput = document.querySelector("#serviceSearch");
const categoryFilter = document.querySelector("#categoryFilter");
function filterServices() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  let count = 0;
  document.querySelectorAll(".service-item").forEach(function (card) {
    const matchesText = card.textContent.toLowerCase().includes(query);
    const matchesDevice = category === "all" || card.dataset.devices.split(" ").includes(category);
    const visible = matchesText && matchesDevice;
    card.hidden = !visible;
    if (visible) count++;
  });
  document.querySelector("#resultCount").textContent = count + (count === 1 ? " service found" : " services found");
  document.querySelector("#noResults").hidden = count !== 0;
}
if (searchInput && categoryFilter) {
  searchInput.addEventListener("input", filterServices);
  categoryFilter.addEventListener("change", filterServices);
  document.querySelector("#clearFilter").addEventListener("click", function () {
    searchInput.value = ""; categoryFilter.value = "all"; filterServices(); searchInput.focus();
  });
  filterServices();
}

// 3. Fill the service list based on the device and calculate an estimate.
function populateServices(deviceSelect, serviceSelect, selectedService) {
  serviceSelect.innerHTML = '<option value="">Choose a service</option>';
  const device = deviceSelect.value;
  if (!prices[device]) return;
  Object.keys(prices[device]).forEach(function (service) {
    const option = document.createElement("option");
    option.value = service;
    option.textContent = serviceNames[service];
    serviceSelect.appendChild(option);
  });
  if (prices[device][selectedService]) serviceSelect.value = selectedService;
}
function getPrice(device, service) {
  if (prices[device] && prices[device][service]) return prices[device][service];
  return null;
}
const estimateForm = document.querySelector("#estimatorForm");
if (estimateForm) {
  const device = document.querySelector("#estimateDevice");
  const service = document.querySelector("#estimateService");
  const priceText = document.querySelector("#estimatedPrice");
  const summary = document.querySelector("#estimateSummary");
  const proceed = document.querySelector("#proceedRequest");
  function updateEstimate() {
    const price = getPrice(device.value, service.value);
    if (price !== null) {
      priceText.textContent = currency(price);
      summary.textContent = deviceNames[device.value] + " · " + serviceNames[service.value];
      proceed.href = "contact.html?device=" + encodeURIComponent(device.value) + "&service=" + encodeURIComponent(service.value) + "#repair-request";
      proceed.removeAttribute("aria-disabled");
      proceed.classList.remove("disabled");
    } else {
      priceText.textContent = "PKR —";
      summary.textContent = "Select your device and service";
      proceed.removeAttribute("href");
      proceed.setAttribute("aria-disabled", "true");
      proceed.classList.add("disabled");
    }
  }
  device.addEventListener("change", function () {
    populateServices(device, service, ""); updateEstimate();
  });
  service.addEventListener("change", updateEstimate);
  estimateForm.addEventListener("submit", function (event) { event.preventDefault(); updateEstimate(); });
  // Each service card can preselect a matching device and repair.
  document.querySelectorAll(".estimate-link").forEach(function (link) {
    link.addEventListener("click", function () {
      device.value = link.dataset.device;
      populateServices(device, service, link.dataset.service);
      updateEstimate();
    });
  });
  const estimateParams = new URLSearchParams(window.location.search);
  if (prices[estimateParams.get("device")]) device.value = estimateParams.get("device");
  populateServices(device, service, estimateParams.get("service"));
  updateEstimate();
}

// 4. Form validation functions. No requests are uploaded or stored.
function showError(input, message) {
  const errorBox = document.getElementById(input.id + "Error");
  input.classList.add("is-invalid");
  input.setAttribute("aria-invalid", "true");
  if (errorBox) errorBox.textContent = message;
}
function clearErrors(form) {
  form.querySelectorAll(".error").forEach(function (errorBox) { errorBox.textContent = ""; });
  form.querySelectorAll(".is-invalid").forEach(function (input) {
    input.classList.remove("is-invalid"); input.removeAttribute("aria-invalid");
  });
}
function validEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
function validPhone(phone) { return /^\+?[0-9 ()-]{10,16}$/.test(phone) && phone.replace(/\D/g, "").length >= 10; }
function todayDate() {
  const now = new Date();
  return now.getFullYear() + "-" + String(now.getMonth()+1).padStart(2,"0") + "-" + String(now.getDate()).padStart(2,"0");
}
function validateForm(form, isRepair) {
  clearErrors(form);
  let valid = true;
  // Mark an individual field invalid and remember overall form status.
  function check(input, condition, message) {
    if (!condition) { showError(input, message); valid = false; }
  }
  const prefix = isRepair ? "repair" : "enquiry";
  function field(name) { return document.querySelector("#" + prefix + name); }
  check(field("Name"), field("Name").value.trim().length > 0, "Please enter your name.");
  check(field("Email"), validEmail(field("Email").value.trim()), "Please enter a valid email address.");
  check(field("Phone"), validPhone(field("Phone").value.trim()), "Please enter a valid phone number.");
  check(field("Message"), field("Message").value.trim().length >= 10, "Please enter at least 10 characters.");
  if (isRepair) {
    check(field("Device"), !!prices[field("Device").value], "Please select a device.");
    check(field("Service"), getPrice(field("Device").value, field("Service").value) !== null, "Please select an available service.");
    check(field("Date"), !!field("Date").value && field("Date").value >= todayDate(), "Choose today or a future date.");
  } else {
    check(field("Subject"), field("Subject").value.trim().length > 0, "Please enter a subject.");
  }
  if (!valid) { const firstError = form.querySelector(".is-invalid"); if (firstError) firstError.focus(); }
  return valid;
}
const repairForm = document.querySelector("#repairForm");
if (repairForm) {
  const device = document.querySelector("#repairDevice");
  const service = document.querySelector("#repairService");
  const date = document.querySelector("#repairDate");
  const feedback = document.querySelector("#repairSuccess");
  date.min = todayDate();
  function updateRepairPrice() {
    const price = getPrice(device.value, service.value);
    document.querySelector("#repairEstimate").textContent = price ? "Estimated cost: " + currency(price) : "Choose a device and service for an estimate.";
  }
  const params = new URLSearchParams(window.location.search);
  const selectedDevice = params.get("device");
  if (prices[selectedDevice]) device.value = selectedDevice;
  populateServices(device, service, params.get("service"));
  updateRepairPrice();
  device.addEventListener("change", function () { populateServices(device, service, ""); updateRepairPrice(); });
  service.addEventListener("change", updateRepairPrice);
  repairForm.addEventListener("submit", function (event) {
    event.preventDefault();
    feedback.hidden = true;
    if (validateForm(repairForm, true)) {
      feedback.textContent = "Demo request completed successfully! Your form passed validation. No request was sent or stored.";
      feedback.hidden = false;
      feedback.focus();
    }
  });
}
const enquiryForm = document.querySelector("#enquiryForm");
if (enquiryForm) {
  enquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const feedback = document.querySelector("#enquirySuccess");
    feedback.hidden = true;
    if (validateForm(enquiryForm, false)) {
      feedback.textContent = "Demo enquiry completed successfully! Your form passed validation. No message was sent or stored.";
      feedback.hidden = false;
      feedback.focus();
    }
  });
}
