// Nav Scroll effect 
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  const searchBox = document.querySelector(".search-box");
  const row2 = document.querySelector(".navbar .container-fluid:nth-child(2)");
  const center = document.querySelector(".center");
  const pills = document.querySelector(".mobile-category-pills");
  const isMobile = window.innerWidth <= 767;

  if (isMobile) {
    navbar.classList.remove("scrolled");
    if (searchBox) searchBox.classList.remove("compact");
    if (pills) {
      pills.style.opacity = "1";
      pills.style.pointerEvents = "auto";
    }
    return;
  }

  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
    if (searchBox) searchBox.classList.add("compact");
    if (center) center.after(searchBox);
    if (pills) {
      pills.style.opacity = "0";
      pills.style.pointerEvents = "none";
    }
  } else {
    navbar.classList.remove("scrolled");
    if (searchBox) searchBox.classList.remove("compact");
    if (row2 && searchBox) row2.appendChild(searchBox);
    if (pills) {
      pills.style.opacity = "1";
      pills.style.pointerEvents = "auto";
    }
  }
});

// left right movemnet

$(".property-section").each(function () {
  const $section = $(this);
  const $row = $section.find(".property-row");
  const $arrows = $section.find(".section-arrows button");

  if (!$row.length || $arrows.length < 2) return;

  const $leftBtn = $arrows.eq(0);
  const $rightBtn = $arrows.eq(1);
  const scrollAmount = 600;
  const row = $row[0];

  function updateArrowState() {
    if (!row.clientWidth) return;

    const maxScroll = Math.max(0, row.scrollWidth - row.clientWidth);
    const atStart = row.scrollLeft <= 0;
    const atEnd = maxScroll === 0 ? true : row.scrollLeft >= maxScroll - 1;

    $leftBtn.toggleClass("is-active", !atStart);
    $rightBtn.toggleClass("is-active", !atEnd);

    const totalPages = Math.max(1, Math.ceil(row.scrollWidth / row.clientWidth));
    const currentPage = Math.min(totalPages, Math.round(row.scrollLeft / row.clientWidth) + 1);
    $section.find(".po-sleep-counter").text(currentPage + " / " + totalPages);
  }

  $leftBtn.on("click", function () {
    $row.animate({ scrollLeft: row.scrollLeft - scrollAmount }, 400, updateArrowState);
  });

  $rightBtn.on("click", function () {
    $row.animate({ scrollLeft: row.scrollLeft + scrollAmount }, 400, updateArrowState);
  });

  $row.on("scroll", updateArrowState);

  // re-check once everything (including images) has actually loaded/sized
  $(window).on("load", updateArrowState);
  updateArrowState();
});

//movemenrt of line
function moveUnderlineTo(item) {
  const underline = document.getElementById("navUnderline");
  if (!underline || !item) return;
  underline.style.width = item.offsetWidth + "px";
  underline.style.transform = `translateX(${item.offsetLeft}px)`;
}

window.addEventListener("DOMContentLoaded", function () {
  moveUnderlineTo(document.querySelector(".top-nav-item.active"));
});

window.addEventListener("resize", function () {
  moveUnderlineTo(document.querySelector(".top-nav-item.active"));
});


//footer
const footerData = {
  popular: [
    ["Dallas", "Apartment rentals"],
    ["North Myrtle Beach", "Flat rentals"],
    ["Portland", "House rentals"],
    ["Nice", "House rentals"],
    ["Barcelona", "Apartment rentals"],
    ["Cleveland", "Flat rentals"],

    ["Galveston", "Cottage rentals"],
    ["Kauai", "Villa rentals"],
    ["Portland", "Monthly Rentals"],
    ["Minneapolis", "Holiday rentals"],
    ["Raleigh", "House rentals"],
    ["Amsterdam", "House rentals"],

    ["Philadelphia", "House rentals"],
    ["Orange Beach", "Villa rentals"],
    ["Gulf Shores", "Flat rentals"],
    ["Niagara Falls", "Cabin rentals"],
    ["Tokyo", "Apartment rentals"]
  ],

  arts: [
    ["Paris", "Apartment rentals"],
    ["Île de Ré", "Holiday rentals"],
    ["Lake Wawasee", "House rentals"],
    ["Lake Como", "Flat rentals"],
    ["Príncipe Real", "Apartment rentals"],
    ["Coronado Islands", "Cottage rentals"],

    ["Covent Garden", "Holiday rentals"],
    ["Assateague Island", "Cottage rentals"],
    ["Lido Key", "Villa rentals"],
    ["Sand Key Beach", "Flat rentals"],
    ["Gozo", "House rentals"],
    ["North Cascades National Park", "Cabin rentals"],

    ["Amalfi Coast", "House rentals"],
    ["Lake Gregory", "Cabin rentals"],
    ["The White House", "House rentals"],
    ["Olympic National Park", "Cottage rentals"],
    ["SoFi Stadium", "Holiday rentals"]
  ],

  beach: [
    ["Long Branch Beach", "Beachfront rentals"],
    ["Carmel Beach", "Holiday rentals"],
    ["Mondello Beach", "Pet-friendly rentals"],
    ["North Beach", "Holiday rentals"],
    ["Bridgetown", "Holiday rentals"],
    ["Sanur", "House rentals"],

    ["Belmar Beach", "Pet-friendly rentals"],
    ["Seacrest Beach", "House rentals"],
    ["Goose Rocks Beach", "House rentals"],
    ["Bradley Beach", "Pet-friendly rentals"],
    ["Cabo San Lucas", "Flat rentals"],
    ["Misquamicut State Beach", "Beachfront rentals"],

    ["Punta Rucia", "Holiday rentals"],
    ["Pipa Beach", "Flat rentals"],
    ["Bean Point Beach", "Holiday rentals"],
    ["Grace Bay Beach", "Apartment rentals"],
    ["Buyé Beach", "Villa rentals"]
  ],

  mountains: [
    ["San Bernardino", "Apartment rentals"],
    ["Pigeon Forge", "Apartment rentals"],
    ["Waynesville", "Cabin rentals"],
    ["Palo Alto", "Holiday rentals"],
    ["Whitefish", "House rentals"],
    ["Tucson", "Monthly Rentals"],

    ["Idaho Springs", "Pet-friendly rentals"],
    ["Bristol", "Apartment rentals"],
    ["Fredericksburg", "Villa rentals"],
    ["Mesa", "House rentals"],
    ["Reno", "Cabin rentals"],
    ["Fullerton", "House rentals"],

    ["Ozark", "Pet-friendly rentals"],
    ["San Mateo", "Monthly Rentals"],
    ["Bentonville", "Apartment rentals"],
    ["Cody", "Flat rentals"],
    ["Durango", "Cabin rentals"]
  ],

  outdoors: [
    ["Niagara Falls", "Cottage rentals"],
    ["Grindelwald", "House rentals"],
    ["Dana Point", "Holiday rentals"],
    ["Stowe", "Apartment rentals"],
    ["Mammoth Lakes", "Flat rentals"],
    ["Tarpon Springs", "Holiday rentals"],

    ["Key Largo", "Flat rentals"],
    ["Albufeira", "Apartment rentals"],
    ["Banff", "Cabin rentals"],
    ["Comal River", "Apartment rentals"],
    ["Island Park", "Flat rentals"],
    ["Hurricane", "Apartment rentals"],

    ["Bradenton Beach", "Cottage rentals"],
    ["Kihei", "Flat rentals"],
    ["Uvita", "House rentals"],
    ["Morro Bay", "Apartment rentals"],
    ["Phoenix", "Holiday rentals"]
  ],

  things: [
    ["Durham", "Things to do"],
    ["Apennine Mountains", "Sports activities"],
    ["Norfolk", "Entertainment"],
    ["Mexico City", "Wellness"],
    ["Seine", "Tours"],
    ["Rome", "Sightseeing"],

    ["San Juan", "Entertainment"],
    ["Taranto", "Entertainment"],
    ["Honshu", "Nature and outdoors"],
    ["Plainview", "Art and culture"],
    ["Elgin", "Things to do"],
    ["Florence", "Things to do"],

    ["7th Arrondissement", "Things to do"],
    ["Great Britain", "Entertainment"],
    ["Nomós Kykládon", "Entertainment"],
    ["Francavilla al Mare", "Art and culture"],
    ["Tokyo", "Entertainment"]
  ]
};


function renderFooter(tab) {
  const container = document.getElementById("footerContent");
  let html = "";
  footerData[tab].forEach(item => {
    html += `<div class="footer-item">
                <h5>${item[0]}</h5>
                <p>${item[1]}</p>
            </div>`;
  });
  html += `<div class="footer-item">
            <h5>Show more <i class="bi bi-chevron-down"></i></h5>
        </div>`;
  container.innerHTML = html;
}

renderFooter("popular");
document.querySelectorAll(".footer-tab").forEach(tab => {
  tab.addEventListener("click", function () {
    document.querySelector(".footer-tab.active").classList.remove("active");
    this.classList.add("active");
    renderFooter(this.dataset.tab);
  });
});

// Map tab names to icon paths
const tabIcons = {
  home: "images/icons/home.avif",
  ballons: "images/icons/ballons.avif",
  bell: "images/icons/bell.avif"
};

const tabLabels = {
  0: "Add guests",
  1: "Add guests",
  2: "Add service"
};

document.querySelectorAll(".top-nav-item").forEach((item, index) => {
  item.addEventListener("click", function () {
    document.querySelector(".top-nav-item.active").classList.remove("active");
    this.classList.add("active");
    moveUnderlineTo(this);

    // Show/hide sections based on which tab
    // index 0 = "All", 1 = "Homes", 2 = "Experiences", 3 = "Services"
    document.getElementById("homes-content").style.display = (index === 0 || index === 1) ? "block" : "none";
    document.getElementById("experiences-content").style.display = index === 2 ? "block" : "none";
    document.getElementById("services-content").style.display = index === 3 ? "block" : "none";

    // Update compact search icon
    const iconImg = this.querySelector("img");
    document.getElementById("searchTabImg").src = iconImg.src;

    // Update search box data-tab for "Add guests / Add service" label swap
    document.querySelector(".search-box").dataset.tab = index;
  });
});

const becomeHostLink = document.getElementById("becomeHostLink");
const loginOverlay = document.getElementById("loginOverlay");

becomeHostLink.addEventListener("click", function (e) {
  e.preventDefault();
  loginOverlay.style.display = "block";
  document.body.style.overflow = "hidden";
});


const loginPhoneInput = document.getElementById("loginPhoneInput");
const loginDisclaimer = document.getElementById("loginDisclaimer");
loginPhoneInput.addEventListener("focus", function () {
  loginDisclaimer.classList.add("show");
});

// Language & Region / Currency Modal
const globeBtn = document.getElementById("globeBtn");
const mainGlobe = document.querySelector(".navbar .globe");
const langOverlay = document.getElementById("langOverlay");
const closeLangModal = document.getElementById("closeLangModal");

globeBtn.addEventListener("click", function (e) {
  e.preventDefault();
  langOverlay.style.display = "flex";
});

mainGlobe.addEventListener("click", function (e) {
  e.preventDefault();
  langOverlay.style.display = "flex";
});

closeLangModal.addEventListener("click", function () {
  langOverlay.style.display = "none";
});

langOverlay.addEventListener("click", function (e) {
  if (e.target === langOverlay) {
    langOverlay.style.display = "none";
  }
});

// Tab switching
document.querySelectorAll(".lang-tab").forEach(tab => {
  tab.addEventListener("click", function () {
    document.querySelector(".lang-tab.active").classList.remove("active");
    this.classList.add("active");

    const isLanguage = this.dataset.tab === "language";
    document.getElementById("languageTabContent").style.display = isLanguage ? "block" : "none";
    document.getElementById("currencyTabContent").style.display = isLanguage ? "none" : "block";
  });
});

// Selecting a language/region or currency
document.querySelectorAll(".lang-full-grid .lang-item").forEach(item => {
  item.addEventListener("click", function () {
    const grid = this.closest(".lang-full-grid");
    const current = grid.querySelector(".lang-item.selected");
    if (current) current.classList.remove("selected");
    this.classList.add("selected");
  });
});


//Menu DropDown
const menuBtn = document.getElementById("menuBtn");
const menuDropdownLoggedOut = document.getElementById("menuDropdownLoggedOut");
const menuDropdownLoggedIn = document.getElementById("menuDropdownLoggedIn");

function getActiveMenuDropdown() {
  return isLoggedIn ? menuDropdownLoggedIn : menuDropdownLoggedOut;
}

menuBtn.addEventListener("click", function (e) {
  e.preventDefault();
  e.stopPropagation();
  getActiveMenuDropdown().classList.toggle("open");
});

document.addEventListener("click", function (e) {
  if (!menuBtn.contains(e.target) &&
    !menuDropdownLoggedOut.contains(e.target) &&
    !menuDropdownLoggedIn.contains(e.target)) {
    menuDropdownLoggedOut.classList.remove("open");
    menuDropdownLoggedIn.classList.remove("open");
  }
});

document.getElementById("becomeHostMenuItem").addEventListener("click", function () {
  menuDropdownLoggedOut.classList.remove("open");
  document.getElementById("loginOverlay").style.display = "block";
  document.body.style.overflow = "hidden";
});


// where items
const whereItem = document.querySelector(".search-item");
const whereDropdown = document.getElementById("whereDropdown");

whereItem.addEventListener("click", function (e) {
  e.stopPropagation();
  const isOpen = whereDropdown.classList.contains("open");
  closeAllDropdowns(whereDropdown);
  if (!isOpen) {
    whereDropdown.classList.add("open");
    this.classList.add("active");
  }
});

document.addEventListener("click", function (e) {
  if (!whereDropdown.contains(e.target) && !whereItem.contains(e.target)) {
    whereDropdown.classList.remove("open");
    whereItem.classList.remove("active");
  }
});

window.addEventListener("scroll", function () {
  if (whereDropdown.classList.contains("open")) {
    whereDropdown.classList.remove("open");
    whereItem.classList.remove("active");
  }
});

// When dropdown
const whenItem = document.querySelectorAll(".search-item")[1];
const whenDropdown = document.getElementById("whenDropdown");
const whenDays = document.getElementById("whenDays");
const whenMonthLabel = document.getElementById("whenMonthLabel");
const whenPrevMonth = document.getElementById("whenPrevMonth");
const whenNextMonth = document.getElementById("whenNextMonth");
const whenSpan = whenItem.querySelector("span");

let viewYear = 2026;
let viewMonth = 5;
const todayDate = new Date(2026, 5, 20);
let selectedDate = null;

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function formatShort(date) {
  return date.getDate() + " " + monthNames[date.getMonth()].slice(0, 3);
}

function clearPresetSelection() {
  document.querySelectorAll(".when-preset").forEach(p => p.classList.remove("selected"));
}

function renderCalendar() {
  whenMonthLabel.textContent = monthNames[viewMonth] + " " + viewYear;

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  whenDays.innerHTML = "";

  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("div");
    empty.className = "when-day empty";
    whenDays.appendChild(empty);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement("div");
    cell.className = "when-day";
    cell.textContent = d;

    const cellDate = new Date(viewYear, viewMonth, d);

    if (cellDate < todayDate) {
      cell.classList.add("disabled");
    } else {
      cell.addEventListener("click", function (e) {
        e.stopPropagation();
        selectDate(cellDate);
      });
    }

    if (selectedDate && cellDate.getTime() === selectedDate.getTime()) {
      cell.classList.add("selected");
    }

    whenDays.appendChild(cell);
  }

  whenPrevMonth.disabled = (viewYear === todayDate.getFullYear() && viewMonth === todayDate.getMonth());
}

function selectDate(date) {
  selectedDate = date;
  whenSpan.textContent = formatShort(date);
  clearPresetSelection();
  renderCalendar();
}

whenPrevMonth.addEventListener("click", function (e) {
  e.stopPropagation();
  if (this.disabled) return;
  viewMonth--;
  if (viewMonth < 0) { viewMonth = 11; viewYear--; }
  renderCalendar();
});

whenNextMonth.addEventListener("click", function (e) {
  e.stopPropagation();
  viewMonth++;
  if (viewMonth > 11) { viewMonth = 0; viewYear++; }
  renderCalendar();
});

document.querySelectorAll(".when-preset").forEach(preset => {
  preset.addEventListener("click", function (e) {
    e.stopPropagation();
    clearPresetSelection();
    this.classList.add("selected");

    const type = this.dataset.preset;

    if (type === "today") {
      selectedDate = new Date(todayDate);
      whenSpan.textContent = "Today";
    } else if (type === "tomorrow") {
      const t = new Date(todayDate);
      t.setDate(t.getDate() + 1);
      selectedDate = t;
      whenSpan.textContent = "Tomorrow";
    } else if (type === "weekend") {
      selectedDate = new Date(todayDate);
      whenSpan.textContent = "This weekend";
    }

    viewYear = selectedDate.getFullYear();
    viewMonth = selectedDate.getMonth();
    renderCalendar();
  });
});

whenItem.addEventListener("click", function (e) {
  e.stopPropagation();
  const isOpen = whenDropdown.classList.contains("open");
  closeAllDropdowns(whenDropdown);
  if (!isOpen) {
    whenDropdown.classList.add("open");
    this.classList.add("active");
    renderCalendar();
  }
});

document.addEventListener("click", function (e) {
  if (!whenDropdown.contains(e.target) && !whenItem.contains(e.target)) {
    whenDropdown.classList.remove("open");
    whenItem.classList.remove("active");
  }
});

window.addEventListener("scroll", function () {
  if (whenDropdown.classList.contains("open")) {
    whenDropdown.classList.remove("open");
    whenItem.classList.remove("active");
  }
});

// who section
const whoItem = document.querySelectorAll(".search-item")[2];
const whoDropdown = document.getElementById("whoDropdown");
const whoSpan = whoItem.querySelector("span");

const guestCounts = { adults: 0, children: 0, infants: 0, pets: 0 };
const guestMax = { adults: 16, children: 10, infants: 5, pets: 5 };
const guestLabel = { adults: "Adults", children: "Children", infants: "Infants", pets: "Pets" };

function updateWhoDisplay() {
  document.getElementById("countAdults").textContent = guestCounts.adults;
  document.getElementById("countChildren").textContent = guestCounts.children;
  document.getElementById("countInfants").textContent = guestCounts.infants;
  document.getElementById("countPets").textContent = guestCounts.pets;

  document.querySelectorAll(".who-minus").forEach(btn => {
    const key = btn.dataset.target;
    btn.disabled = guestCounts[key] <= 0;
  });

  document.querySelectorAll(".who-plus").forEach(btn => {
    const key = btn.dataset.target;
    btn.disabled = guestCounts[key] >= guestMax[key];
  });

  const totalGuests = guestCounts.adults + guestCounts.children;

  if (totalGuests === 0) {
    whoSpan.textContent = "Add guests";
  } else {
    let parts = [];
    parts.push(totalGuests + (totalGuests === 1 ? " guest" : " guests"));
    if (guestCounts.infants > 0) parts.push(guestCounts.infants + (guestCounts.infants === 1 ? " infant" : " infants"));
    if (guestCounts.pets > 0) parts.push(guestCounts.pets + (guestCounts.pets === 1 ? " pet" : " pets"));
    whoSpan.textContent = parts.join(", ");
  }
}

document.querySelectorAll(".who-minus").forEach(btn => {
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    const key = this.dataset.target;
    if (guestCounts[key] > 0) {
      guestCounts[key]--;
      updateWhoDisplay();
    }
  });
});

document.querySelectorAll(".who-plus").forEach(btn => {
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    const key = this.dataset.target;
    if (guestCounts[key] < guestMax[key]) {
      guestCounts[key]++;
      updateWhoDisplay();
    }
  });
});

whoItem.addEventListener("click", function (e) {
  e.stopPropagation();
  const isOpen = whoDropdown.classList.contains("open");
  closeAllDropdowns(whoDropdown);
  if (!isOpen) {
    whoDropdown.classList.add("open");
    this.classList.add("active");
  }
});

document.addEventListener("click", function (e) {
  if (!whoDropdown.contains(e.target) && !whoItem.contains(e.target)) {
    whoDropdown.classList.remove("open");
    whoItem.classList.remove("active");
  }
});

window.addEventListener("scroll", function () {
  if (whoDropdown.classList.contains("open")) {
    whoDropdown.classList.remove("open");
    whoItem.classList.remove("active");
  }
});

updateWhoDisplay();

function closeAllDropdowns(except) {
  if (except !== whereDropdown) { whereDropdown.classList.remove("open"); whereItem.classList.remove("active"); }
  if (except !== whenDropdown) { whenDropdown.classList.remove("open"); whenItem.classList.remove("active"); }
  if (except !== whoDropdown) { whoDropdown.classList.remove("open"); whoItem.classList.remove("active"); }
}

// === MOBILE SEARCH PILL: tap to expand the real search box ===
const searchBoxMobile = document.getElementById("searchBoxMobile");
const realSearchBox = document.querySelector(".search-box");

searchBoxMobile.addEventListener("click", function (e) {
  e.stopPropagation();
  if (window.innerWidth <= 644) {
    realSearchBox.style.display = "flex";
    realSearchBox.classList.add("mobile-expanded");
    whereDropdown.classList.add("open");
    whereItem.classList.add("active");
  }
});

// Tapping outside the expanded mobile search box collapses it back to the pill
document.addEventListener("click", function (e) {
  if (
    window.innerWidth <= 644 &&
    realSearchBox.classList.contains("mobile-expanded") &&
    !realSearchBox.contains(e.target) &&
    !searchBoxMobile.contains(e.target)
  ) {
    realSearchBox.classList.remove("mobile-expanded");
    realSearchBox.style.display = "";
    whereDropdown.classList.remove("open");
    whenDropdown.classList.remove("open");
    whoDropdown.classList.remove("open");
    whereItem.classList.remove("active");
    whenItem.classList.remove("active");
    whoItem.classList.remove("active");
  }
});

// === MOBILE BOTTOM TAB BAR: Log in tab opens login overlay ===
document.getElementById("mobileLoginTab").addEventListener("click", function () {
  document.getElementById("loginOverlay").style.display = "block";
  document.body.style.overflow = "hidden";
});

document.querySelectorAll(".mobile-tab").forEach(tab => {
  tab.addEventListener("click", function () {
    const current = document.querySelector(".mobile-tab.active");
    if (current) current.classList.remove("active");
    this.classList.add("active");
  });
});


// Tablet category pills
document.querySelectorAll(".mobile-category-pills .pill").forEach((pill, index) => {
  pill.addEventListener("click", function () {
    document.querySelectorAll(".mobile-category-pills .pill")
      .forEach(p => p.classList.remove("active"));
    this.classList.add("active");

    document.getElementById("homes-content").style.display =
      (index === 0 || index === 1) ? "block" : "none";
    document.getElementById("experiences-content").style.display =
      index === 2 ? "block" : "none";
    document.getElementById("services-content").style.display =
      index === 3 ? "block" : "none";
  });
});

// Help Centre
$(document).on("click", "#helpCentreItem", function () {
  $("#menuDropdown").removeClass("open");
  $("#helpCenter").show();
  $("body").css("overflow", "hidden");
});

// Help Centre (logged in)
$(document).on("click", "#helpCentreItemLoggedIn", function () {
  $("#menuDropdownLoggedIn").removeClass("open");
  $("#helpCenter").show();
  $("body").css("overflow", "hidden");
});

// Help Centre login button
$("#helpLoginBtn").on("click", function () {
  $("#helpCenter").hide();
  $("#loginOverlay").show();
});

// Help Centre tabs
$(".help-tab").on("click", function () {
  $(".help-tab.active").removeClass("active");
  $(this).addClass("active");
});

// Close help centre - logo click
$(".help-nav-left").on("click", function () {
  $("#helpCenter").hide();
  $("body").css("overflow", "");
});

// Help search dropdown
$(document).on("click", "#helpSearchInput", function (e) {
  e.stopPropagation();
  $("#helpSearchBox").addClass("expanded");
  $("#helpSearchDropdown").addClass("open");
});

$(document).on("click", function (e) {
  if (!$(e.target).closest(".help-search-wrapper").length) {
    $("#helpSearchBox").removeClass("expanded");
    $("#helpSearchDropdown").removeClass("open");
  }
});

$(document).on("click", "#helpSearchBtn", function () {
  $("#helpSearchBox").removeClass("expanded");
  $("#helpSearchDropdown").removeClass("open");
});


// Property card click === open overlay
function openPropertyOverlay(card) {
  const title = card.dataset.title || card.querySelector('.title')?.textContent?.trim() || 'Property';
  const rating = card.dataset.rating || '4.9';
  const img = card.querySelector('img')?.src || '';
  const loc = card.dataset.location || (title.includes(' in ') ? title.split(' in ')[1] : 'India');
  const mapIframe = document.getElementById('poMapIframe');
  if (mapIframe) {
    mapIframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(loc)}&z=12&output=embed`;
  }
  const host = card.dataset.host || 'Arbaaz';

  const mhHostName = document.getElementById('mh-host-name');
  if (mhHostName) mhHostName.textContent = host;

  const mhSuperTitle = document.getElementById('mh-superhost-title');
  if (mhSuperTitle) mhSuperTitle.textContent = host + ' is a Superhost';

  const mhHostImg = document.getElementById('mh-host-img');
  if (mhHostImg) mhHostImg.src = img;

  document.getElementById('od-title').textContent = title;
  document.getElementById('od-subtitle').textContent = 'Entire place in ' + loc;
  document.getElementById('od-meta').textContent = '6 guests · 3 bedrooms · 3 beds · 4 bathrooms';
  document.getElementById('od-rating2').textContent = rating;
  document.getElementById('od-location').textContent = loc + ', India';
  document.getElementById('od-cal-loc').textContent = loc;
  document.getElementById('od-host').textContent = host;

  const fullLocation = card.dataset.location || (loc + ', Maharashtra, India');
  renderBreadcrumb(fullLocation);

  ['od-main-img', 'od-img2', 'od-img3', 'od-img4', 'od-img5'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.src = img;
  });

  // --- old price / discount price line ---
  const oldPriceEl = document.getElementById('od-old-price');
  const priceRaw = card.dataset.price || '0';
  const priceNum = parseInt(priceRaw.replace(/,/g, ''), 10) || 0;
  const PRICE_THRESHOLD = 20000;

  if (oldPriceEl) {
    if (priceNum > PRICE_THRESHOLD) {
      const fakeOldPrice = Math.round(priceNum * 1.3 / 100) * 100;
      oldPriceEl.textContent = '₹' + fakeOldPrice.toLocaleString('en-IN');
      oldPriceEl.classList.remove('po-hidden');
    } else {
      oldPriceEl.textContent = '';
      oldPriceEl.classList.add('po-hidden');
    }
  }

  // --- guest favourite box ---
  const guestFavBox = document.getElementById('poGuestFavBox');
  const GUEST_FAV_THRESHOLD = 4.9;

  if (guestFavBox) {
    const ratingNum = parseFloat(rating) || 0;
    if (ratingNum >= GUEST_FAV_THRESHOLD) {
      guestFavBox.style.display = 'flex';
      document.getElementById('poGuestFavRating').textContent = rating;
      const reviewCount = card.dataset.reviews || '4';
      document.getElementById('poGuestFavReviewCount').textContent = reviewCount;
    } else {
      guestFavBox.style.display = 'none';
    }
  }

  // --- listing badge ---
  const badgeEl = document.getElementById('poListingBadge');
  const badgeIconEl = document.getElementById('poListingBadgeIcon');
  const badgeTextEl = document.getElementById('poListingBadgeText');

  if (badgeEl && badgeIconEl && badgeTextEl) {
    badgeEl.style.display = 'flex';
    if (priceNum > PRICE_THRESHOLD) {
      badgeEl.classList.remove('rare');
      badgeEl.classList.add('discount');
      badgeIconEl.className = 'bi bi-tag-fill';
      badgeTextEl.textContent = 'This host is offering a discount';
    } else {
      badgeEl.classList.remove('discount');
      badgeEl.classList.add('rare');
      badgeIconEl.className = 'bi bi-gem';
      badgeTextEl.textContent = 'Rare find! This place is usually booked';
    }
  }

  const overlay = document.getElementById('propertyOverlay');
  const navbar = document.getElementById('poNavbar');

  navbar.classList.remove('scrolled');
  if (typeof renderCalendars === "function") {
    renderCalendars();
  }
  overlay.style.display = 'block';
  overlay.scrollTop = 0;
  document.body.style.overflow = 'hidden';

  overlay.removeEventListener('scroll', handlePoScroll);
  overlay.addEventListener('scroll', handlePoScroll);
}

function handlePoScroll() {
  const navbar = document.getElementById('poNavbar');
  const photoGrid = document.getElementById('po-photos');
  if (!photoGrid) return;
  const gridBottom = photoGrid.getBoundingClientRect().bottom;
  navbar.classList.toggle('scrolled', gridBottom < 70);
}

document.addEventListener('click', function (e) {
  const card = e.target.closest('.property-card');
  if (!card) return;
  if (e.target.closest('.heart-icon')) return;

  e.preventDefault();
  e.stopPropagation();
  openPropertyOverlay(card);
});




/* ============================================
   ADD AT THE END OF THE FILE (alongside your other
   one-time event listener setups, e.g. near
   closePropertyOverlay's listener):
============================================ */

// Share button — uses native share sheet if available, else just logs
const poShareBtn = document.getElementById('poShareBtn');
if (poShareBtn) {
  poShareBtn.addEventListener('click', function () {
    const title = document.getElementById('od-title')?.textContent || 'Check out this place';
    if (navigator.share) {
      navigator.share({ title, url: window.location.href }).catch(() => { });
    } else {
      // Fallback: copy link
      navigator.clipboard?.writeText(window.location.href);
    }
  });
}

// Save button — toggles saved state (heart fill + red)
const poSaveBtn = document.getElementById('poSaveBtn');
if (poSaveBtn) {
  poSaveBtn.addEventListener('click', function () {
    this.classList.toggle('saved');
  });
}


const closePropertyOverlayBtn = document.getElementById('closePropertyOverlay');
if (closePropertyOverlayBtn) {
  closePropertyOverlayBtn.addEventListener('click', function () {
    const overlay = document.getElementById('propertyOverlay');
    overlay.style.display = 'none';
    overlay.removeEventListener('scroll', handlePoScroll);
    document.getElementById('poNavbar').classList.remove('scrolled');
    document.body.style.overflow = '';
  });
}


let renderCalendars;
document.addEventListener("DOMContentLoaded", function () {
  try {
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const weekdayLabels = ["S", "M", "T", "W", "T", "F", "S"];

    let baseYear = 2026, baseMonth = 6; // July 2026
    let checkIn = new Date(2026, 6, 3);
    let checkOut = new Date(2026, 6, 5);
    const todayDate = new Date(2026, 5, 20);

    function buildMonthGrid(gridEl, year, month) {
      gridEl.innerHTML = "";
      weekdayLabels.forEach(w => {
        const wd = document.createElement("div");
        wd.className = "prc-weekday";
        wd.textContent = w;
        gridEl.appendChild(wd);
      });

      const firstDay = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        empty.className = "prc-day empty";
        gridEl.appendChild(empty);
      }

      for (let d = 1; d <= daysInMonth; d++) {
        const cell = document.createElement("div");
        cell.className = "prc-day";
        cell.textContent = d;
        const cellDate = new Date(year, month, d);

        if (cellDate < todayDate) {
          cell.classList.add("disabled");
        } else {
          cell.addEventListener("click", function (e) {
            e.stopPropagation();
            handleDayClick(cellDate);
          });
        }

        if (checkIn && cellDate.getTime() === checkIn.getTime()) {
          cell.classList.add("selected", "range-start");
        }
        if (checkOut && cellDate.getTime() === checkOut.getTime()) {
          cell.classList.add("selected", "range-end");
        }
        if (checkIn && checkOut && cellDate > checkIn && cellDate < checkOut) {
          cell.classList.add("in-range");
        }

        gridEl.appendChild(cell);
      }
    }

    function renderCalendars() {
      const grid1 = document.getElementById("prcGrid1");
      const grid2 = document.getElementById("prcGrid2");
      const label1 = document.getElementById("prcMonthLabel1");
      const label2 = document.getElementById("prcMonthLabel2");

      if (!grid1 || !grid2 || !label1 || !label2) return;

      let m2year = baseYear, m2month = baseMonth + 1;
      if (m2month > 11) { m2month = 0; m2year++; }

      label1.textContent = monthNames[baseMonth] + " " + baseYear;
      label2.textContent = monthNames[m2month] + " " + m2year;

      buildMonthGrid(grid1, baseYear, baseMonth);
      buildMonthGrid(grid2, m2year, m2month);

      const prevBtn = document.getElementById("prcPrevMonth");
      if (prevBtn) {
        prevBtn.disabled = (baseYear === todayDate.getFullYear() && baseMonth === todayDate.getMonth());
      }

      updateHeadingText();
    }

    window.renderCalendars = renderCalendars;

    function handleDayClick(date) {
      if (!checkIn || (checkIn && checkOut)) {
        checkIn = date;
        checkOut = null;
      } else if (date < checkIn) {
        checkIn = date;
        checkOut = null;
      } else {
        checkOut = date;
      }
      renderCalendars();
    }

    function updateHeadingText() {
      const locEl = document.getElementById("od-cal-loc");
      const headingEl = locEl ? locEl.closest("h3") : null;
      const subEl = headingEl ? headingEl.nextElementSibling : null;

      if (checkIn && checkOut) {
        const nights = Math.round((checkOut - checkIn) / 86400000);
        if (headingEl && headingEl.firstChild) {
          headingEl.firstChild.textContent = nights + (nights === 1 ? " night in " : " nights in ");
        }
        if (subEl) subEl.textContent = formatDate(checkIn) + " - " + formatDate(checkOut);
      } else if (checkIn) {
        if (subEl) subEl.textContent = formatDate(checkIn) + " - Add checkout date";
      }
    }

    function formatDate(d) {
      return d.getDate() + " " + monthNames[d.getMonth()].slice(0, 3) + " " + d.getFullYear();
    }

    const prevBtn = document.getElementById("prcPrevMonth");
    const nextBtn = document.getElementById("prcNextMonth");
    const clearLink = document.getElementById("prcClearDates");

    if (prevBtn) prevBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (this.disabled) return;
      baseMonth--;
      if (baseMonth < 0) { baseMonth = 11; baseYear--; }
      renderCalendars();
    });

    if (nextBtn) nextBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      baseMonth++;
      if (baseMonth > 11) { baseMonth = 0; baseYear++; }
      renderCalendars();
    });

    if (clearLink) clearLink.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      checkIn = null;
      checkOut = null;
      renderCalendars();
    });

    renderCalendars();
  } catch (err) {
    console.error("Calendar init failed:", err);
  }
});

(function () {
  const pillsRow = document.getElementById('poRevPills');
  const nextBtn = document.getElementById('poRevPillsNext');
  if (!pillsRow || !nextBtn) return;

  nextBtn.addEventListener('click', function () {
    pillsRow.scrollBy({ left: 250, behavior: 'smooth' });
  });

  pillsRow.querySelectorAll('.po-rev-pill').forEach(pill => {
    pill.addEventListener('click', function () {
      pillsRow.querySelector('.po-rev-pill.active')?.classList.remove('active');
      this.classList.add('active');
    });
  });
})();

// inside openPropertyOverlay(card), after the loc/host variables are defined:

(function () {
  const row = document.getElementById('moreStaysRow');
  const prevBtn = document.querySelector('.more-stays-prev');
  const nextBtn = document.querySelector('.more-stays-next');
  const counter = document.getElementById('moreStaysCounter');

  if (!row || !prevBtn || !nextBtn) return;

  const scrollAmount = 3; // cards per click
  let page = 1;
  const totalPages = 2;

  function updateButtons() {
    prevBtn.disabled = row.scrollLeft <= 0;
    nextBtn.disabled = row.scrollLeft + row.clientWidth >= row.scrollWidth - 5;
    if (counter) counter.textContent = `${page} / ${totalPages}`;
  }

  prevBtn.addEventListener('click', () => {
    row.scrollBy({ left: -row.clientWidth, behavior: 'smooth' });
    page = Math.max(1, page - 1);
    setTimeout(updateButtons, 300);
  });

  nextBtn.addEventListener('click', () => {
    row.scrollBy({ left: row.clientWidth, behavior: 'smooth' });
    page = Math.min(totalPages, page + 1);
    setTimeout(updateButtons, 300);
  });

  row.addEventListener('scroll', updateButtons);
  updateButtons(); // initial state on load
})();


function renderBreadcrumb(locationString) {
  // e.g. locationString = "Lonavala, Maharashtra, India"
  const parts = locationString.split(',').map(p => p.trim());
  const city = parts[0];
  const state = parts[1] || '';
  const country = parts[2] || 'India';

  const slug = s => s.toLowerCase().replace(/\s+/g, '-');

  const crumbs = [
    { name: 'Airbnb', href: 'https://www.airbnb.co.in/' },
    { name: country, href: `https://www.airbnb.co.in/${slug(country)}/stays` },
    { name: state, href: `https://www.airbnb.co.in/${slug(state)}-${slug(country)}/stays` },
    { name: city, href: `https://www.airbnb.co.in/${slug(city)}-${slug(country)}/stays` },
  ].filter(c => c.name);

  const breadcrumbEl = document.getElementById('poBreadcrumb');
  breadcrumbEl.innerHTML = crumbs
    .map((c, i) => `<a href="${c.href}">${c.name}</a>${i < crumbs.length - 1 ? '<span class="crumb-sep">&gt;</span>' : ''}`)
    .join('');

  document.getElementById('poExploreCity').textContent = city;
}

// Call this wherever you already set od-location, passing the same string, e.g.:
// renderBreadcrumb(document.getElementById('od-location').textContent);


// ===== DEMO LOGIN SIMULATION =====
let isLoggedIn = false;

const loginContinueBtn = document.getElementById("loginContinueBtn");
const beforeLoginHost = document.getElementById("beforeLoginHost");
const afterLoginSwitch = document.getElementById("afterLoginSwitch");
const userAvatarItem = document.getElementById("userAvatarItem");
const menuNotifDot = document.getElementById("menuNotifDot");
const navbarGlobeLi = document.querySelector(".navbar .globe");
const menuLoginItem = document.getElementById("menuLoginItem");
const menuLogoutItem = document.getElementById("menuLogoutItem");


function updateLoginUI() {
  if (isLoggedIn) {
    beforeLoginHost.classList.add("hide-logged-in");
    afterLoginSwitch.classList.add("show-logged-in");
    userAvatarItem.classList.add("show-logged-in");
    menuNotifDot.classList.add("show-logged-in");
    if (navbarGlobeLi) navbarGlobeLi.style.display = "none";

    menuDropdownLoggedOut.classList.remove("open");
    menuDropdownLoggedIn.classList.remove("open");
  } else {
    beforeLoginHost.classList.remove("hide-logged-in");
    afterLoginSwitch.classList.remove("show-logged-in");
    userAvatarItem.classList.remove("show-logged-in");
    menuNotifDot.classList.remove("show-logged-in");
    if (navbarGlobeLi) navbarGlobeLi.style.display = "flex";

    menuDropdownLoggedIn.classList.remove("open");
    menuDropdownLoggedOut.classList.remove("open");
  }
}

updateLoginUI();

if (loginContinueBtn) {
  loginContinueBtn.addEventListener("click", function () {
    const inputValue = document.getElementById("loginPhoneInput").value.trim();
    if (inputValue === "") {
      alert("Please enter a phone number or email to continue (demo).");
      return;
    }
    isLoggedIn = true;
    updateLoginUI();
    document.getElementById("loginOverlay").style.display = "none";
    document.body.style.overflow = "";
  });
}

// SINGLE listener — handles both "log in" and "log out" cases
if (menuLoginItem) {
  menuLoginItem.addEventListener("click", function () {
    menuDropdownLoggedOut.classList.remove("open");
    document.getElementById("loginOverlay").style.display = "block";
    document.body.style.overflow = "hidden";
  });
}

if (menuLogoutItem) {
  menuLogoutItem.addEventListener("click", function () {
    menuDropdownLoggedIn.classList.remove("open");
    isLoggedIn = false;
    updateLoginUI();
  });
}

const tripsMenuItem = document.getElementById('tripsMenuItem');
if (tripsMenuItem) {
  tripsMenuItem.addEventListener('click', function () {
    const loggedInDropdown = document.getElementById('menuDropdownLoggedIn');
    if (loggedInDropdown) loggedInDropdown.classList.remove('open');
    document.getElementById('tripsPage').style.display = 'block';
    document.body.style.overflow = 'hidden';
  });
} else {
  console.warn('tripsMenuItem not found — check the id is on the HTML element');
}


const tripsGetStartedBtn = document.getElementById('tripsGetStartedBtn');
if (tripsGetStartedBtn) {
  tripsGetStartedBtn.addEventListener('click', function () {
    // Hide the Trips page
    document.getElementById('tripsPage').style.display = 'none';
    document.body.style.overflow = '';

    // Make sure any other overlays are closed too
    const propertyOverlay = document.getElementById('propertyOverlay');
    if (propertyOverlay) propertyOverlay.style.display = 'none';

    const helpCenter = document.getElementById('helpCenter');
    if (helpCenter) helpCenter.style.display = 'none';

    // Scroll back to top of homepage
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Reset navbar state (in case it was scrolled/compact)
    const navbar = document.querySelector('.navbar');
    if (navbar) navbar.classList.remove('scrolled');
  });
}

const tripsLogo = document.querySelector('.trips-logo');
if (tripsLogo) {
  tripsLogo.addEventListener('click', function () {
    document.getElementById('tripsPage').style.display = 'none';
    document.body.style.overflow = '';
    window.scrollTo({ top: 0, behavior: 'instant' });
    const navbar = document.querySelector('.navbar');
    if (navbar) navbar.classList.remove('scrolled');
  });
}

// Open Messages page from menu
const messagesMenuItem = document.getElementById('messagesMenuItem');
if (messagesMenuItem) {
  messagesMenuItem.addEventListener('click', function () {
    const loggedOutDropdown = document.getElementById('menuDropdownLoggedOut');
    if (loggedOutDropdown) loggedOutDropdown.classList.remove('open');

    const loggedInDropdown = document.getElementById('menuDropdownLoggedIn');
    if (loggedInDropdown) loggedInDropdown.classList.remove('open');

    const messagesPage = document.getElementById('messagesPage');
    if (messagesPage) {
      messagesPage.style.display = 'block';
      document.body.style.overflow = 'hidden';
    }
  });
}

// Close on logo click (same pattern as help centre)
const messagesPageLogo = document.querySelector('#messagesPage .help-nav-left');
if (messagesPageLogo) {
  messagesPageLogo.addEventListener('click', function () {
    document.getElementById('messagesPage').style.display = 'none';
    document.body.style.overflow = '';
    document.getElementById('hostingDashboard').style.display = 'block'; // add this line
  });
}

// Open Profile page from menu
const profileMenuItem = document.getElementById('profileMenuItem');
if (profileMenuItem) {
  profileMenuItem.addEventListener('click', function () {
    const loggedOutDropdown = document.getElementById('menuDropdownLoggedOut');
    if (loggedOutDropdown) loggedOutDropdown.classList.remove('open');

    const loggedInDropdown = document.getElementById('menuDropdownLoggedIn');
    if (loggedInDropdown) loggedInDropdown.classList.remove('open');

    const profilePage = document.getElementById('profilePage');
    if (profilePage) {
      profilePage.style.display = 'block';
      document.body.style.overflow = 'hidden';
    }
  });
}

// Close Profile page on logo click (same pattern as messages/help centre)
const profilePageLogo = document.querySelector('#profilePage .help-nav-left');
if (profilePageLogo) {
  profilePageLogo.addEventListener('click', function () {
    document.getElementById('profilePage').style.display = 'none';
    document.body.style.overflow = '';
  });
}

// Profile sidebar tab switching (About me / Past trips / Connections)
const profileTabs = [
  { tabId: 'profileAboutTab', panelId: 'profileAboutPanel' },
  { tabId: 'profileTripsTab', panelId: 'profileTripsPanel' },
  { tabId: 'profileConnectionsTab', panelId: 'profileConnectionsPanel' }
];

function showProfileTab(activeTabId) {
  profileTabs.forEach(function (t) {
    const tabEl = document.getElementById(t.tabId);
    const panelEl = document.getElementById(t.panelId);
    if (!tabEl || !panelEl) return;

    if (t.tabId === activeTabId) {
      tabEl.classList.add('active');
      panelEl.style.display = 'block';
    } else {
      tabEl.classList.remove('active');
      panelEl.style.display = 'none';
    }
  });
}

profileTabs.forEach(function (t) {
  const tabEl = document.getElementById(t.tabId);
  if (tabEl) {
    tabEl.addEventListener('click', function () {
      showProfileTab(t.tabId);
    });
  }
});

// "Book a trip" buttons on Profile page jump to Trips page
const profileTripsBookBtn = document.getElementById('profileTripsBookBtn');
if (profileTripsBookBtn) {
  profileTripsBookBtn.addEventListener('click', function () {
    document.getElementById('profilePage').style.display = 'none';
    const tripsPage = document.getElementById('tripsPage');
    if (tripsPage) tripsPage.style.display = 'block';
  });
}

const profileConnectionsBookBtn = document.getElementById('profileConnectionsBookBtn');
if (profileConnectionsBookBtn) {
  profileConnectionsBookBtn.addEventListener('click', function () {
    document.getElementById('profilePage').style.display = 'none';
    const tripsPage = document.getElementById('tripsPage');
    if (tripsPage) tripsPage.style.display = 'block';
  });
}

// Unread filter toggle
const msgAllFilter = document.getElementById('msgAllFilter');
const msgUnreadFilter = document.getElementById('msgUnreadFilter');
const msgConvoList = document.getElementById('msgConvoList');
const msgEmptyState = document.getElementById('msgEmptyState');
const msgClearFilters = document.getElementById('msgClearFilters');

if (msgUnreadFilter && msgAllFilter && msgConvoList && msgEmptyState) {
  msgUnreadFilter.addEventListener('click', function () {
    msgAllFilter.classList.remove('active');
    msgUnreadFilter.classList.add('active');
    msgConvoList.style.display = 'none';
    msgEmptyState.style.display = 'block';
  });

  msgAllFilter.addEventListener('click', function () {
    msgUnreadFilter.classList.remove('active');
    msgAllFilter.classList.add('active');
    msgConvoList.style.display = 'block';
    msgEmptyState.style.display = 'none';
  });
}

if (msgClearFilters && msgAllFilter) {
  msgClearFilters.addEventListener('click', function () {
    msgAllFilter.click();
  });
}

// Open/close "In this conversation" info modal
const msgThreadInfoBtn = document.querySelector('.msg-thread-info-btn');
const msgInfoOverlay = document.getElementById('msgInfoOverlay');
const msgInfoClose = document.getElementById('msgInfoClose');

if (msgThreadInfoBtn && msgInfoOverlay) {
  msgThreadInfoBtn.addEventListener('click', function () {
    msgInfoOverlay.classList.add('open');
  });
}

if (msgInfoClose && msgInfoOverlay) {
  msgInfoClose.addEventListener('click', function () {
    msgInfoOverlay.classList.remove('open');
  });
}

// Close on backdrop click
if (msgInfoOverlay) {
  msgInfoOverlay.addEventListener('click', function (e) {
    if (e.target === msgInfoOverlay) {
      msgInfoOverlay.classList.remove('open');
    }
  });
}


// Open/close Messaging settings modal
const msgSettingsBtn2 = document.getElementById('msgSettingsBtn');
const msgSettingsOverlay = document.getElementById('msgSettingsOverlay');
const msgSettingsClose = document.getElementById('msgSettingsClose');

if (msgSettingsBtn2 && msgSettingsOverlay) {
  msgSettingsBtn2.addEventListener('click', function () {
    msgSettingsOverlay.classList.add('open');
  });
}

if (msgSettingsClose && msgSettingsOverlay) {
  msgSettingsClose.addEventListener('click', function () {
    msgSettingsOverlay.classList.remove('open');
  });
}

// Close on backdrop click
if (msgSettingsOverlay) {
  msgSettingsOverlay.addEventListener('click', function (e) {
    if (e.target === msgSettingsOverlay) {
      msgSettingsOverlay.classList.remove('open');
    }
  });
}


// Open Manage Quick Replies page
const manageQuickRepliesItem = document.getElementById('manageQuickRepliesItem');
const quickRepliesPage = document.getElementById('quickRepliesPage');
const qrBackBtn = document.getElementById('qrBackBtn');

if (manageQuickRepliesItem && quickRepliesPage) {
  manageQuickRepliesItem.addEventListener('click', function () {
    if (msgSettingsOverlay) msgSettingsOverlay.classList.remove('open');
    quickRepliesPage.style.display = 'block';
  });
}

if (qrBackBtn && quickRepliesPage) {
  qrBackBtn.addEventListener('click', function () {
    quickRepliesPage.style.display = 'none';
  });
}

// Open/close Suggested replies modal
const suggestedRepliesItem = document.getElementById('suggestedRepliesItem');
const msgSuggestedOverlay = document.getElementById('msgSuggestedOverlay');
const msgSuggestedClose = document.getElementById('msgSuggestedClose');

if (suggestedRepliesItem && msgSuggestedOverlay) {
  suggestedRepliesItem.addEventListener('click', function () {
    if (msgSettingsOverlay) msgSettingsOverlay.classList.remove('open');
    msgSuggestedOverlay.classList.add('open');
  });
}

if (msgSuggestedClose && msgSuggestedOverlay) {
  msgSuggestedClose.addEventListener('click', function () {
    msgSuggestedOverlay.classList.remove('open');
  });
}

// Close on backdrop click
if (msgSuggestedOverlay) {
  msgSuggestedOverlay.addEventListener('click', function (e) {
    if (e.target === msgSuggestedOverlay) {
      msgSuggestedOverlay.classList.remove('open');
    }
  });
}


// Open/close Archived view
const archivedItem = document.getElementById('archivedItem');
const msgArchivedSidebar = document.getElementById('msgArchivedSidebar');
const msgSidebarEl = document.querySelector('.msg-sidebar');
const archivedBackBtn = document.getElementById('archivedBackBtn');
const archivedShowAllBtn = document.getElementById('archivedShowAllBtn');

function showArchivedView() {
  if (msgSettingsOverlay) msgSettingsOverlay.classList.remove('open');
  if (msgSidebarEl) msgSidebarEl.style.display = 'none';
  if (msgArchivedSidebar) msgArchivedSidebar.style.display = 'block';
}

function hideArchivedView() {
  if (msgArchivedSidebar) msgArchivedSidebar.style.display = 'none';
  if (msgSidebarEl) msgSidebarEl.style.display = 'block';
}

if (archivedItem) {
  archivedItem.addEventListener('click', showArchivedView);
}

if (archivedBackBtn) {
  archivedBackBtn.addEventListener('click', hideArchivedView);
}

if (archivedShowAllBtn) {
  archivedShowAllBtn.addEventListener('click', hideArchivedView);
}


// Open/close Give Feedback modal
const giveFeedbackItem = document.getElementById('giveFeedbackItem');
const msgFeedbackOverlay = document.getElementById('msgFeedbackOverlay');
const msgFeedbackClose = document.getElementById('msgFeedbackClose');
const msgFeedbackText = document.getElementById('msgFeedbackText');
const msgFeedbackSubmit = document.getElementById('msgFeedbackSubmit');
const msgFeedbackBugCheckbox = document.getElementById('msgFeedbackBugCheckbox');

if (giveFeedbackItem && msgFeedbackOverlay) {
  giveFeedbackItem.addEventListener('click', function () {
    if (msgSettingsOverlay) msgSettingsOverlay.classList.remove('open');
    msgFeedbackOverlay.classList.add('open');
  });
}

function closeFeedbackModal() {
  msgFeedbackOverlay.classList.remove('open');
  msgFeedbackText.value = '';
  msgFeedbackBugCheckbox.checked = false;
  msgFeedbackSubmit.disabled = true;
  msgFeedbackSubmit.classList.remove('enabled');
}

if (msgFeedbackClose && msgFeedbackOverlay) {
  msgFeedbackClose.addEventListener('click', closeFeedbackModal);
}

if (msgFeedbackOverlay) {
  msgFeedbackOverlay.addEventListener('click', function (e) {
    if (e.target === msgFeedbackOverlay) closeFeedbackModal();
  });
}

// Enable submit only when textarea has content
if (msgFeedbackText && msgFeedbackSubmit) {
  msgFeedbackText.addEventListener('input', function () {
    const hasText = msgFeedbackText.value.trim().length > 0;
    msgFeedbackSubmit.disabled = !hasText;
    msgFeedbackSubmit.classList.toggle('enabled', hasText);
  });
}

// Submit feedback
if (msgFeedbackSubmit) {
  msgFeedbackSubmit.addEventListener('click', function () {
    if (msgFeedbackSubmit.disabled) return;
    console.log('Feedback submitted:', {
      text: msgFeedbackText.value,
      isBug: msgFeedbackBugCheckbox.checked
    });
    closeFeedbackModal();
  });
}



// Sliding search bar
const msgSidebarHeaderWrap = document.getElementById('msgSidebarHeaderWrap');
const msgSearchCancel = document.getElementById('msgSearchCancel');
const msgSearchInput = document.getElementById('msgSearchInput');

if (msgSearchBtn && msgSidebarHeaderWrap) {
  msgSearchBtn.addEventListener('click', function () {
    msgSidebarHeaderWrap.classList.add('search-open');
    setTimeout(function () {
      if (msgSearchInput) msgSearchInput.focus();
    }, 280);
  });
}

if (msgSearchCancel && msgSidebarHeaderWrap) {
  msgSearchCancel.addEventListener('click', function () {
    msgSidebarHeaderWrap.classList.remove('search-open');
    if (msgSearchInput) msgSearchInput.value = '';
  });
}



// Open Edit Profile page from "Get started" (delegated - works even if button
// is added dynamically or script runs before the button exists in the DOM)
document.addEventListener('click', function (e) {
  const btn = e.target.closest('#profileGetStartedBtn');
  if (btn) {
    const editProfilePage = document.getElementById('editProfilePage');
    if (editProfilePage) {
      editProfilePage.style.display = 'block';
      document.body.style.overflow = 'hidden';
    } else {
      console.warn('editProfilePage element not found in the DOM.');
    }
  }
});

// Close on logo click
const editProfilePageLogo = document.querySelector('#editProfilePage .help-nav-left');
if (editProfilePageLogo) {
  editProfilePageLogo.addEventListener('click', function () {
    document.getElementById('editProfilePage').style.display = 'none';
  });
}

// Done button closes the page
const editProfileDoneBtn = document.getElementById('editProfileDoneBtn');
if (editProfileDoneBtn) {
  editProfileDoneBtn.addEventListener('click', function () {
    document.getElementById('editProfilePage').style.display = 'none';
  });
}

/* ============================================
   PROFILE FIELD MODAL SYSTEM
============================================ */

const EDITP_FIELD_CONFIG = {
  work: {
    title: "What do you do for work?",
    sub: "Tell us what your profession is. If you don't have a traditional job, tell us your life's calling. Example: Nurse, parent to four kids, or retired surfer. Where is this shown?",
    placeholder: "My work:",
    label: "My work"
  },
  travel: {
    title: "Where have you always wanted to travel?",
    sub: "Whether it's on your bucket list or your shortlist, tell us a place you can't wait to visit.",
    placeholder: "Where I've always wanted to go:",
    label: "Where I've always wanted to go"
  },
  skill: {
    title: "What's your most useless skill?",
    sub: "Share a surprising but pointless talent you have. Example: Shuffling cards with one hand.",
    placeholder: "My most useless skill:",
    label: "My most useless skill"
  },
  pets: {
    title: "Do you have any pets in your life?",
    sub: "Share any pets you have and their names. Example: My calico cat Whiskers or my speedy tortoise Leonardo.",
    placeholder: "Pets:",
    label: "Pets"
  },
  school: {
    title: "Where did you go to school?",
    sub: "Whether it's home school, secondary school or trade school, name the school that made you who you are.",
    placeholder: "Where I went to school:",
    label: "Where I went to school"
  },
  time: {
    title: "What do you spend too much time doing?",
    sub: "Share an activity or hobby you spend lots of free time on. Example: Watching cat videos or playing chess.",
    placeholder: "I spend too much time:",
    label: "I spend too much time"
  },
  funfact: {
    title: "What's a fun fact about you?",
    sub: "Share something unique or unexpected about you. Example: I was in a music video or I'm a juggler.",
    placeholder: "My fun fact:",
    label: "My fun fact"
  },
  song: {
    title: "What was your favourite song in secondary school?",
    sub: "However embarrassing, share the tune you listened to on repeat as a teenager.",
    placeholder: "My favourite song in secondary school:",
    label: "My favourite song in secondary school"
  },
  obsessed: {
    title: "What are you obsessed with?",
    sub: "Share whatever you can't get enough of – in a good way. Example: Baking rosemary focaccia.",
    placeholder: "I'm obsessed with:",
    label: "I'm obsessed with"
  },
  bio: {
    title: "What would your biography title be?",
    sub: "If someone wrote a book about your life, what would they call it? Example: Born to Roam or Chronicles of a Dog Mum.",
    placeholder: "My biography title would be:",
    label: "My biography title would be"
  }
};

const editpFieldValues = {};
let editpActiveFieldKey = null;

function editpOpenFieldModal(key) {
  const config = EDITP_FIELD_CONFIG[key];
  if (!config) return;

  editpActiveFieldKey = key;

  document.getElementById('editpFieldModalTitle').textContent = config.title;
  document.getElementById('editpFieldModalSub').textContent = config.sub;

  const input = document.getElementById('editpFieldModalInput');
  input.placeholder = config.placeholder;
  input.value = editpFieldValues[key] || '';
  input.maxLength = 40;

  editpUpdateCharCount();

  document.getElementById('editpFieldModalOverlay').classList.add('active');
  input.focus();
}

function editpCloseFieldModal() {
  document.getElementById('editpFieldModalOverlay').classList.remove('active');
  editpActiveFieldKey = null;
}

function editpUpdateCharCount() {
  const input = document.getElementById('editpFieldModalInput');
  const left = input.maxLength - input.value.length;
  document.getElementById('editpFieldModalCharsLeft').textContent = left;
}

document.getElementById('editpFieldModalInput').addEventListener('input', editpUpdateCharCount);

document.getElementById('editpFieldModalClose').addEventListener('click', editpCloseFieldModal);
document.getElementById('editpFieldModalOverlay').addEventListener('click', function (e) {
  if (e.target === this) editpCloseFieldModal();
});

document.getElementById('editpFieldModalSave').addEventListener('click', function () {
  if (!editpActiveFieldKey) return;
  const value = document.getElementById('editpFieldModalInput').value.trim();
  editpFieldValues[editpActiveFieldKey] = value;
  editpRefreshFieldDisplay(editpActiveFieldKey, value);
  editpCloseFieldModal();
});

function editpRefreshFieldDisplay(key, value) {
  const config = EDITP_FIELD_CONFIG[key];
  const el = document.querySelector(`.editp-field[data-field="${key}"]`);
  if (!el) return;
  const span = el.querySelector('.editp-field-text');
  if (span) {
    span.textContent = value ? value : config.label;
  }
}

// Delegated click handler for all field rows
document.addEventListener('click', function (e) {
  const fieldEl = e.target.closest('.editp-field[data-field]');
  if (!fieldEl) return;
  const key = fieldEl.getAttribute('data-field');
  if (key === 'languages') {
    editpOpenLangModal();
  } else {
    editpOpenFieldModal(key);
  }
});

/* ============================================
   LANGUAGES MODAL
============================================ */
const EDITP_LANGUAGES = [
  "English", "Afrikaans", "Albanian", "American Sign Language", "Arabic", "Armenian", "Azerbaijani",
  "Basque", "Belarusian", "Bengali", "Bosnian", "Brazilian Sign Language", "British Sign Language",
  "Bulgarian", "Burmese", "Catalan", "Chinese", "Chinese Sign Language", "Croatian", "Czech", "Danish",
  "Dutch", "Estonian", "Filipino", "Finnish", "French", "French Sign Language", "Galician", "Georgian",
  "German", "Greek", "Gujarati", "Haitian Creole", "Hebrew", "Hindi", "Hungarian", "Icelandic",
  "Indonesian", "Irish", "Italian", "Japanese", "Kannada", "Khmer", "Korean", "Kyrgyz", "Lao", "Latvian",
  "Lithuanian", "Macedonian", "Malay", "Maltese", "Marathi", "Norwegian", "Persian", "Polish",
  "Portuguese", "Punjabi", "Romanian", "Russian", "Serbian", "Sign Language", "Slovak", "Slovenian",
  "Spanish", "Spanish Sign Language", "Swahili", "Swedish", "Tagalog", "Tamil", "Telugu", "Thai",
  "Turkish", "Ukrainian", "Urdu", "Vietnamese", "Xhosa", "Zulu"
];

let editpSelectedLanguages = new Set();

function editpBuildLangList() {
  const list = document.getElementById('editpLangList');
  list.innerHTML = '';
  EDITP_LANGUAGES.forEach(function (lang) {
    const item = document.createElement('div');
    item.className = 'editp-lang-item';
    item.dataset.lang = lang.toLowerCase();

    const label = document.createElement('span');
    label.textContent = lang;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = editpSelectedLanguages.has(lang);
    checkbox.addEventListener('change', function () {
      if (checkbox.checked) {
        editpSelectedLanguages.add(lang);
      } else {
        editpSelectedLanguages.delete(lang);
      }
    });

    item.addEventListener('click', function (e) {
      if (e.target !== checkbox) {
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event('change'));
      }
    });

    item.appendChild(label);
    item.appendChild(checkbox);
    list.appendChild(item);
  });
}

function editpOpenLangModal() {
  editpBuildLangList();
  document.getElementById('editpLangSearch').value = '';
  document.getElementById('editpLangModalOverlay').classList.add('active');
}

function editpCloseLangModal() {
  document.getElementById('editpLangModalOverlay').classList.remove('active');
}

document.getElementById('editpLangModalClose').addEventListener('click', editpCloseLangModal);
document.getElementById('editpLangModalOverlay').addEventListener('click', function (e) {
  if (e.target === this) editpCloseLangModal();
});

document.getElementById('editpLangSearch').addEventListener('input', function () {
  const query = this.value.trim().toLowerCase();
  document.querySelectorAll('.editp-lang-item').forEach(function (item) {
    item.classList.toggle('hidden', !item.dataset.lang.includes(query));
  });
});

document.getElementById('editpLangModalSave').addEventListener('click', function () {
  const el = document.querySelector('.editp-field[data-field="languages"] .editp-field-text');
  if (el) {
    const selected = Array.from(editpSelectedLanguages);
    el.textContent = selected.length ? selected.join(', ') : 'Languages I speak';
  }
  editpCloseLangModal();
});

// ADD THIS — new trigger for the logged-in menu
const loggedInGlobeItem = document.getElementById('loggedInGlobeItem');
loggedInGlobeItem.addEventListener('click', () => {
  langOverlay.style.display = 'flex'; // reuse existing langOverlay variable, don't redeclare
  menuDropdownLoggedIn.classList.remove('show');
});

/* ============================================
   DECADE YOU WERE BORN MODAL
============================================ */
let editpDecadeVisible = false;


document.addEventListener('click', function (e) {
  const fieldEl = e.target.closest('.editp-field[data-field]');
  if (!fieldEl) return;
  const key = fieldEl.getAttribute('data-field');
  if (key === 'birth-decade') {
    document.getElementById('editpDecadeToggle').checked = editpDecadeVisible;
    document.getElementById('editpDecadeModalOverlay').classList.add('active');
  } else if (key === 'location') {
    document.getElementById('editpLocationSearch').value = editpSelectedCity || '';
    document.getElementById('editpLocationResults').innerHTML = '';
    document.getElementById('editpLocationModalSave').disabled = !editpSelectedCity;
    document.getElementById('editpLocationModalOverlay').classList.add('active');
  }
});

document.getElementById('editpDecadeModalClose').addEventListener('click', function () {
  document.getElementById('editpDecadeModalOverlay').classList.remove('active');
});
document.getElementById('editpDecadeModalOverlay').addEventListener('click', function (e) {
  if (e.target === this) this.classList.remove('active');
});

document.getElementById('editpDecadeModalSave').addEventListener('click', function () {
  editpDecadeVisible = document.getElementById('editpDecadeToggle').checked;
  const el = document.querySelector('.editp-field[data-field="birth-decade"] .editp-field-text');
  if (el) el.textContent = editpDecadeVisible ? 'Born in the 00s' : 'Decade I was born';
  document.getElementById('editpDecadeModalOverlay').classList.remove('active');
});

/* ============================================
   WHERE YOU LIVE MODAL (city search)
============================================ */
// Small static demo list — swap with a real geocoding API call if you have one
const EDITP_CITIES = [
  "Mumbai, India", "Pune, India", "Pimpri-Chinchwad, India", "Delhi, India", "Bengaluru, India",
  "Hyderabad, India", "Chennai, India", "Kolkata, India", "Ahmedabad, India", "Jaipur, India",
  "Lonavala, India", "Goa, India", "New York, USA", "London, UK", "Paris, France", "Dubai, UAE",
  "Singapore", "Tokyo, Japan", "Sydney, Australia", "Toronto, Canada"
];

let editpSelectedCity = '';

function editpRenderCityResults(query) {
  const list = document.getElementById('editpLocationResults');
  list.innerHTML = '';
  if (!query) return;

  const matches = EDITP_CITIES.filter(function (city) {
    return city.toLowerCase().includes(query.toLowerCase());
  });

  matches.forEach(function (city) {
    const item = document.createElement('div');
    item.className = 'editp-location-item';
    item.textContent = city;
    if (city === editpSelectedCity) item.classList.add('selected');
    item.addEventListener('click', function () {
      editpSelectedCity = city;
      document.getElementById('editpLocationSearch').value = city;
      document.getElementById('editpLocationModalSave').disabled = false;
      editpRenderCityResults(city);
    });
    list.appendChild(item);
  });
}

document.getElementById('editpLocationSearch').addEventListener('input', function () {
  editpRenderCityResults(this.value.trim());
});

document.getElementById('editpLocationModalClose').addEventListener('click', function () {
  document.getElementById('editpLocationModalOverlay').classList.remove('active');
});
document.getElementById('editpLocationModalOverlay').addEventListener('click', function (e) {
  if (e.target === this) this.classList.remove('active');
});

document.getElementById('editpLocationModalSave').addEventListener('click', function () {
  const el = document.querySelector('.editp-field[data-field="location"] .editp-field-text');
  if (el) el.textContent = editpSelectedCity || 'Where I live';
  document.getElementById('editpLocationModalOverlay').classList.remove('active');
});


/* ============================================
   ABOUT YOU MODAL (Add intro)
============================================ */
let editpAboutText = '';

document.getElementById('editpAddIntroLink').addEventListener('click', function (e) {
  e.preventDefault();
  document.getElementById('editpAboutInput').value = editpAboutText;
  editpUpdateAboutCharCount();
  document.getElementById('editpAboutModalOverlay').classList.add('active');
});

document.getElementById('editpAboutModalClose').addEventListener('click', function () {
  document.getElementById('editpAboutModalOverlay').classList.remove('active');
});
document.getElementById('editpAboutModalOverlay').addEventListener('click', function (e) {
  if (e.target === this) this.classList.remove('active');
});

document.getElementById('editpAboutInput').addEventListener('input', editpUpdateAboutCharCount);

function editpUpdateAboutCharCount() {
  const input = document.getElementById('editpAboutInput');
  const left = 500 - input.value.length;
  document.getElementById('editpAboutCharsLeft').textContent = left;
}

document.getElementById('editpAboutModalSave').addEventListener('click', function () {
  editpAboutText = document.getElementById('editpAboutInput').value.trim();
  const box = document.querySelector('.editp-about-box');
  if (editpAboutText) {
    box.innerHTML = `<p style="color:#222;">${editpAboutText}</p><a href="#" id="editpAddIntroLink">Edit intro</a>`;
    // rebind click since we replaced the link
    document.getElementById('editpAddIntroLink').addEventListener('click', function (e) {
      e.preventDefault();
      document.getElementById('editpAboutInput').value = editpAboutText;
      editpUpdateAboutCharCount();
      document.getElementById('editpAboutModalOverlay').classList.add('active');
    });
  }
  document.getElementById('editpAboutModalOverlay').classList.remove('active');
});

/* ============================================
   STAMPS TOGGLE — blue active state
============================================ */
document.getElementById('editpStampsToggle').addEventListener('change', function () {
  const stampsWrap = document.getElementById('editpStamps');
  const editBtn = document.getElementById('editpEditStampsBtn');
  if (this.checked) {
    stampsWrap.classList.add('active');
    editBtn.disabled = false;
  } else {
    stampsWrap.classList.remove('active');
    editBtn.disabled = true;
  }
});

/* ============================================
   INTERESTS — data
============================================ */
const EDITP_INTERESTS_SHOWN = [
  { name: "Food scenes", icon: "bi-egg-fried" },
  { name: "Outdoors", icon: "bi-tree" },
  { name: "Live music", icon: "bi-music-note-beamed" },
  { name: "Photography", icon: "bi-camera" },
  { name: "Films", icon: "bi-film" },
  { name: "Cooking", icon: "bi-cup-hot" },
  { name: "Coffee", icon: "bi-cup-straw" },
  { name: "Shopping", icon: "bi-bag" },
  { name: "Nightlife", icon: "bi-moon-stars" },
  { name: "Animals", icon: "bi-paw" },
  { name: "Fitness", icon: "bi-heart-pulse" },
  { name: "Local culture", icon: "bi-people" },
  { name: "Swimming", icon: "bi-water" },
  { name: "Reading", icon: "bi-book" },
  { name: "Cars", icon: "bi-car-front" },
  { name: "Live sports", icon: "bi-trophy" }
];

const EDITP_INTERESTS_ALL = [
  "Adrenaline sports", "American football", "Animals", "Anime", "Archery", "Architecture", "Art",
  "Artisanal crafts", "Aviation", "Badminton", "Baseball", "Basketball", "Basque pelota", "Billiards",
  "Board games", "Bobsleighing", "Bocce ball", "Bowling", "Boxing", "Bridge", "Building things",
  "Camping", "Canoeing", "Card games", "Cars", "Charreria", "Cheerleading", "Chess", "Climbing",
  "Cocktails", "Coffee", "Comedy", "Content creation", "Cooking", "Crafting", "Cricket",
  "Cultural heritage", "Curling", "Cycling", "Dance", "Darts", "Design", "Diving", "Dodgeball",
  "Equestrian sports", "Fantasy sports", "Fashion", "Fencing", "Figure skating", "Films", "Fishing",
  "Fitness", "Food scenes", "Football", "Gardening", "Golf", "Gymnastics", "Hair", "Handball", "Hiking",
  "History", "Hockey", "Home improvement", "Horse racing", "Ice hockey", "Judo", "Karate", "Kayaking",
  "Kickboxing", "Kung fu", "Lacrosse", "Live music", "Live sports", "Local culture", "Luge", "Make-up",
  "Meditation", "Motor sports", "Museums", "Netball", "Nightlife", "Outdoors", "Padel", "Pentathlon",
  "Photography", "Pickleball", "Plants", "Playing music", "Podcasts", "Poker", "Polo", "Puzzles",
  "Racquetball", "Reading", "Rodeo", "Roller derby", "Rollerskating", "Rowing", "Rugby", "Running",
  "Sailing", "Self-care", "Shooting sports", "Shopping", "Singing", "Skateboarding", "Skiing",
  "Snorkelling", "Snowboarding", "Social activism", "Spa", "Squash", "Sumo wrestling", "Surfing",
  "Sustainability", "Swimming", "Table tennis", "Taekwondo", "Tai chi", "Technology", "Tennis",
  "Theatre", "Track & field", "Travel", "TV", "Ultimate frisbee", "Video games", "Volleyball",
  "Volunteering", "Walking", "Water polo", "Water sports", "Weightlifting", "Wine", "Wrestling",
  "Writing", "Yoga"
];

let editpSelectedInterests = new Set();
const EDITP_INTERESTS_MAX = 20;

/* ============================================
   FIRST MODAL — pill grid
============================================ */
function editpBuildInterestPills() {
  const grid = document.getElementById('editpInterestPillsGrid');
  grid.innerHTML = '';
  EDITP_INTERESTS_SHOWN.forEach(function (item) {
    const pill = document.createElement('div');
    pill.className = 'editp-interest-pill';
    if (editpSelectedInterests.has(item.name)) pill.classList.add('selected');
    pill.innerHTML = `<i class="bi ${item.icon}"></i><span>${item.name}</span>`;
    pill.addEventListener('click', function () {
      editpToggleInterest(item.name);
      pill.classList.toggle('selected');
      editpUpdateInterestsCount();
    });
    grid.appendChild(pill);
  });
  editpUpdateInterestsCount();
}

function editpToggleInterest(name) {
  if (editpSelectedInterests.has(name)) {
    editpSelectedInterests.delete(name);
  } else {
    if (editpSelectedInterests.size >= EDITP_INTERESTS_MAX) return;
    editpSelectedInterests.add(name);
  }
}

function editpUpdateInterestsCount() {
  document.getElementById('editpInterestsCount').textContent =
    `${editpSelectedInterests.size}/${EDITP_INTERESTS_MAX} selected`;
}

function editpOpenInterestsModal() {
  editpBuildInterestPills();
  document.getElementById('editpInterestsModalOverlay').classList.add('active');
}

// Open on any "+" pill click
document.addEventListener('click', function (e) {
  if (e.target.closest('.editp-interest-add')) {
    editpOpenInterestsModal();
  }
});

document.getElementById('editpInterestsModalClose').addEventListener('click', function () {
  document.getElementById('editpInterestsModalOverlay').classList.remove('active');
});
document.getElementById('editpInterestsModalOverlay').addEventListener('click', function (e) {
  if (e.target === this) this.classList.remove('active');
});

document.getElementById('editpInterestsModalSave').addEventListener('click', function () {
  editpRenderSelectedInterestPills();
  document.getElementById('editpInterestsModalOverlay').classList.remove('active');
});

/* ============================================
   "Show all" -> second modal
============================================ */
document.getElementById('editpShowAllInterestsLink').addEventListener('click', function (e) {
  e.preventDefault();
  editpBuildFullInterestsList();
  document.getElementById('editpInterestsFullModalOverlay').classList.add('active');
});

function editpBuildFullInterestsList() {
  const list = document.getElementById('editpInterestsFullList');
  list.innerHTML = '';
  EDITP_INTERESTS_ALL.forEach(function (name) {
    const item = document.createElement('div');
    item.className = 'editp-lang-item';
    item.dataset.name = name.toLowerCase();

    const label = document.createElement('span');
    label.textContent = name;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = editpSelectedInterests.has(name);
    checkbox.addEventListener('change', function () {
      if (checkbox.checked) {
        if (editpSelectedInterests.size >= EDITP_INTERESTS_MAX) {
          checkbox.checked = false;
          return;
        }
        editpSelectedInterests.add(name);
      } else {
        editpSelectedInterests.delete(name);
      }
    });

    item.addEventListener('click', function (e) {
      if (e.target !== checkbox) {
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event('change'));
      }
    });

    item.appendChild(label);
    item.appendChild(checkbox);
    list.appendChild(item);
  });
}

document.getElementById('editpInterestsSearch').addEventListener('input', function () {
  const query = this.value.trim().toLowerCase();
  document.querySelectorAll('#editpInterestsFullList .editp-lang-item').forEach(function (item) {
    item.classList.toggle('hidden', !item.dataset.name.includes(query));
  });
});

document.getElementById('editpInterestsFullModalClose').addEventListener('click', function () {
  document.getElementById('editpInterestsFullModalOverlay').classList.remove('active');
});
document.getElementById('editpInterestsFullModalOverlay').addEventListener('click', function (e) {
  if (e.target === this) this.classList.remove('active');
});

document.getElementById('editpInterestsFullDone').addEventListener('click', function () {
  editpBuildInterestPills(); // refresh first modal's selected state underneath
  editpRenderSelectedInterestPills();
  document.getElementById('editpInterestsFullModalOverlay').classList.remove('active');
});

/* ============================================
   Render selected interests back on the profile page
============================================ */
function editpRenderSelectedInterestPills() {
  const row = document.getElementById('editpInterestsRow');
  row.innerHTML = '';
  editpSelectedInterests.forEach(function (name) {
    const pill = document.createElement('div');
    pill.className = 'editp-interest-pill selected';
    pill.textContent = name;
    row.appendChild(pill);
  });
  // Keep at least one "+" add button always available
  const addBtn = document.createElement('button');
  addBtn.className = 'editp-interest-add';
  addBtn.textContent = '+';
  row.appendChild(addBtn);
}

document.getElementById('editpAddInterestsBtn').addEventListener('click', function () {
  editpOpenInterestsModal();
});

document.getElementById('profileTripsBookBtn').addEventListener('click', function () {
  document.getElementById('profilePage').style.display = 'none';
  document.body.style.overflow = '';
  window.scrollTo(0, 0);
});



document.getElementById('notificationsMenuItem').addEventListener('click', function () {
  document.getElementById('notificationsPage').style.display = 'block';
  document.body.style.overflow = 'hidden';
  // close the menu dropdown if it's open
  document.getElementById('menuDropdownLoggedIn').classList.remove('open');
});

// Close via logo click, same pattern as your other overlay pages
document.getElementById('notifNavLogo').addEventListener('click', function () {
  document.getElementById('notificationsPage').style.display = 'none';
  document.body.style.overflow = '';
});

document.getElementById('accountSettingsMenuItem').addEventListener('click', function () {
  document.getElementById('accountSettingsPage').style.display = 'flex';
  document.getElementById('menuDropdownLoggedIn').classList.remove('open');
});

document.getElementById('accountSettingsDoneBtn').addEventListener('click', function () {
  document.getElementById('accountSettingsPage').style.display = 'none';
});

// Sidebar nav switching (only "personal" has content for now; others just highlight)
const panelMap = {
  personal: 'asPersonalPanel',
  login: 'asLoginPanel',
  privacy: 'asPrivacyPanel',
  notifications: 'asNotificationsPanel',
  taxes: 'asTaxesPanel',
  payments: 'asPaymentsPanel',
  languages: 'asLanguagesPanel',
  booking: 'asBookingPanel',
  travel: 'asTravelPanel',
  professional: 'asProfessionalPanel'
};

document.querySelectorAll('.as-nav-item').forEach(function (item) {
  item.addEventListener('click', function () {
    document.querySelectorAll('.as-nav-item').forEach(n => n.classList.remove('active'));
    this.classList.add('active');

    document.querySelectorAll('.as-panel').forEach(p => p.classList.remove('active'));
    const panelId = panelMap[this.dataset.panel];
    if (panelId) {
      const panel = document.getElementById(panelId);
      if (panel) panel.classList.add('active');
    }
  });
});

// Show personal panel by default when opened
document.getElementById('asPersonalPanel').classList.add('active');

document.getElementById('accountSettingsMenuItem').addEventListener('click', function () {
  document.getElementById('accountSettingsPage').style.display = 'flex';
  document.body.style.overflow = 'hidden';   // ADD THIS
  document.getElementById('menuDropdownLoggedIn').classList.remove('open');
});

document.getElementById('accountSettingsDoneBtn').addEventListener('click', function () {
  document.getElementById('accountSettingsPage').style.display = 'none';
  document.body.style.overflow = '';   // ADD THIS
});


document.addEventListener('click', function (e) {
  const actionLink = e.target.closest('.as-row-action[data-action]');
  const cancelLink = e.target.closest('.as-expand-cancel[data-cancel]');
  if (!actionLink && !cancelLink) return;
  e.preventDefault();

  if (cancelLink) {
    const key = cancelLink.getAttribute('data-cancel');
    document.getElementById('as-expand-' + key).classList.remove('active');
    const row = document.querySelector(`.as-row[data-row="${key}"]`);
    if (row) row.classList.remove('as-row-hidden');
    document.querySelectorAll('.as-row, .as-info-card').forEach(function (el) {
      el.classList.remove('as-dimmed');
    });
    return;
  }

  const key = actionLink.getAttribute('data-action');
  const expandPanel = document.getElementById('as-expand-' + key);
  const isOpen = expandPanel.classList.contains('active');

  document.querySelectorAll('.as-expand.active').forEach(function (panel) {
    panel.classList.remove('active');
  });
  document.querySelectorAll('.as-row.as-row-hidden').forEach(function (row) {
    row.classList.remove('as-row-hidden');
  });

  if (!isOpen) {
    expandPanel.classList.add('active');
    document.querySelectorAll('.as-row').forEach(function (row) {
      if (row.getAttribute('data-row') !== key) {
        row.classList.add('as-dimmed');
      } else {
        row.classList.remove('as-dimmed');
        row.classList.add('as-row-hidden');
      }
    });
    const infoCard = document.querySelector('.as-info-card');
    if (infoCard) infoCard.classList.add('as-dimmed');
  } else {
    document.querySelectorAll('.as-row, .as-info-card').forEach(function (el) {
      el.classList.remove('as-dimmed');
    });
  }
});


// Save buttons just close the expand panel and restore state (wire real save logic later)
document.addEventListener('click', function (e) {
  const saveBtn = e.target.closest('.as-save-btn[data-save]');
  if (!saveBtn || saveBtn.hasAttribute('disabled')) return;

  const key = saveBtn.getAttribute('data-save');
  document.getElementById('as-expand-' + key).classList.remove('active');

  const row = document.querySelector(`.as-row[data-row="${key}"]`);
  if (row) {
    const rowText = row.querySelector('.as-row-text');
    if (rowText) rowText.classList.remove('as-row-text-hidden');
    row.classList.remove('as-row-collapsed');
  }

  const actionLink = document.querySelector(`.as-row-action[data-action="${key}"]`);
  if (actionLink) {
    const originalText = actionLink.getAttribute('data-original-text');
    if (originalText) {
      actionLink.textContent = originalText;
      actionLink.removeAttribute('data-original-text');
    }
  }

  document.querySelectorAll('.as-row, .as-info-card').forEach(function (el) {
    el.classList.remove('as-dimmed');
  });
});

document.addEventListener('click', function (e) {
  const tab = e.target.closest('.ls-tab[data-lstab]');
  if (!tab) return;
  const parent = tab.closest('.as-panel');
  if (!parent) return;

  parent.querySelectorAll('.ls-tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');

  const tabName = tab.dataset.lstab;
  const loginContent = parent.querySelector('#asLoginTabContent');
  const sharedContent = parent.querySelector('#asSharedAccessTabContent');
  if (loginContent) loginContent.style.display = tabName === 'login' ? 'block' : 'none';
  if (sharedContent) sharedContent.style.display = tabName === 'sharedAccess' ? 'block' : 'none';
});

// Only Passkeys "Add" → show confirm modal
document.addEventListener('click', function (e) {
  const link = e.target.closest('.as-row-action');
  if (!link) return;

  const row = link.closest('.as-row');
  if (!row) return;
  const label = row.querySelector('.as-row-label')?.textContent?.trim();

  if (label === 'Passkeys') {
    e.preventDefault();
    document.getElementById('confirmAccountModal').style.display = 'flex';
  }
});


// Close confirm modal
document.getElementById('closeConfirmModal')?.addEventListener('click', function () {
  document.getElementById('confirmAccountModal').style.display = 'none';
});

document.addEventListener('click', function (e) {
  const link = e.target.closest('.as-row-action');
  if (!link) return;
  const row = link.closest('.as-row');
  if (!row) return;
  const label = row.querySelector('.as-row-label')?.textContent?.trim();
  if (label === 'Passkeys') {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById('confirmAccountModal').style.display = 'flex';
  }
});


// "Create" → hide row, show inline expand
document.getElementById('asPasswordCreateBtn')?.addEventListener('click', function (e) {
  e.preventDefault();
  document.getElementById('asPasswordRow').style.display = 'none';
  document.getElementById('asPasswordExpand').style.display = 'block';
});

// "Cancel" → show row, hide expand
document.getElementById('asPasswordCancelBtn')?.addEventListener('click', function (e) {
  e.preventDefault();
  document.getElementById('asPasswordExpand').style.display = 'none';
  document.getElementById('asPasswordRow').style.display = 'flex';
  document.getElementById('newPasswordInput').value = '';
  document.getElementById('confirmPasswordInput').value = '';
});

// "Update password"
document.getElementById('updatePasswordBtn')?.addEventListener('click', function () {
  const np = document.getElementById('newPasswordInput').value;
  const cp = document.getElementById('confirmPasswordInput').value;
  if (!np || !cp) { alert('Please fill both fields.'); return; }
  if (np !== cp) { alert('Passwords do not match.'); return; }
  // success
  document.getElementById('asPasswordExpand').style.display = 'none';
  document.getElementById('asPasswordRow').style.display = 'flex';
  document.querySelector('#asPasswordRow .as-row-value').textContent = 'Added';
  document.querySelector('#asPasswordRow .as-row-action').textContent = 'Edit';
  document.getElementById('newPasswordInput').value = '';
  document.getElementById('confirmPasswordInput').value = '';
});


document.getElementById('asRequestDataOpen')?.addEventListener('click', function () {
  document.querySelectorAll('.as-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('asRequestDataPanel').classList.add('active');
});

document.getElementById('asRequestDataBack')?.addEventListener('click', function () {
  document.querySelectorAll('.as-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('asPrivacyPanel').classList.add('active');
});

function asCheckRequestDataFormValid() {
  const country = document.getElementById('asRequestCountry').value;
  const format = document.getElementById('asRequestFormat').value;
  const btn = document.getElementById('asRequestDataSubmitBtn');
  btn.disabled = !(country && format);
}
document.getElementById('asRequestCountry')?.addEventListener('change', asCheckRequestDataFormValid);
document.getElementById('asRequestFormat')?.addEventListener('change', asCheckRequestDataFormValid);


document.addEventListener('click', function (e) {
  const tab = e.target.closest('.ls-tab[data-nstab]');
  if (!tab) return;
  const parent = tab.closest('.as-panel');
  if (!parent) return;

  parent.querySelectorAll('.ls-tab[data-nstab]').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');

  const tabName = tab.dataset.nstab;
  const offersContent = parent.querySelector('#asNotifOffersTab');
  const accountContent = parent.querySelector('#asNotifAccountTab');
  if (offersContent) offersContent.style.display = tabName === 'offers' ? 'block' : 'none';
  if (accountContent) accountContent.style.display = tabName === 'account' ? 'block' : 'none';
});

const notifEditData = {
  'Recognition and achievements': {
    sub: 'Get recognised for reaching hosting milestones and Superhost status.',
    channels: [
      { label: 'Email', checked: false },
      { label: 'SMS', checked: false },
      { label: 'Phone calls', checked: false }
    ]
  },
  'Insights and tips': {
    sub: 'Reach your hosting goals with data-backed tips and insights.',
    channels: [
      { label: 'Email', checked: false },
      { label: 'SMS', checked: false },
      { label: 'Phone calls', checked: false }
    ]
  },
  'Pricing trends and suggestions': {
    sub: 'Optimise your price with data-backed tips and insights.',
    channels: [
      { label: 'Email', checked: false },
      { label: 'SMS', checked: false },
      { label: 'Phone calls', checked: false }
    ]
  },
  'Hosting perks': {
    sub: 'Take advantage of Airbnb perks like discounts on partner products and special promotions.',
    channels: [
      { label: 'Email', checked: false },
      { label: 'SMS', checked: false },
      { label: 'Phone calls', checked: false }
    ]
  },
  'News and updates': {
    sub: 'Be first to know about new tools and changes to the app and our service.',
    channels: [
      { label: 'Email', checked: false },
      { label: 'SMS', checked: false },
      { label: 'Phone calls', checked: false }
    ]
  },
  'Local laws and regulations': {
    sub: 'Get updates on short-term rental laws in your area.',
    channels: [
      { label: 'Email', checked: false },
      { label: 'SMS', checked: false },
      { label: 'Phone calls', checked: false }
    ]
  },
  'Inspiration and offers': {
    sub: 'Inspiring stays, experiences, and deals.',
    channels: [
      { label: 'Email', checked: false },
      { label: 'SMS', checked: false }
    ]
  },
  'Trip planning': {
    sub: 'Personalised recommendations for your trip.',
    channels: [
      { label: 'Email', checked: false },
      { label: 'SMS', checked: false }
    ]
  },
  'News and programmes': {
    sub: 'Stay in the know about brand-new programmes and announcements.',
    channels: [
      { label: 'Email', checked: false },
      { label: 'SMS', checked: false }
    ]
  },
  'Feedback': {
    sub: "Let us know how we're doing and how we can improve.",
    channels: [
      { label: 'Email', checked: false },
      { label: 'SMS', checked: false }
    ]
  },
  'Travel regulations': {
    sub: 'Travel smart with updates about regulations.',
    channels: [
      { label: 'Email', checked: false },
      { label: 'SMS', checked: false }
    ]
  },

  // ===== ACCOUNT TAB =====
  'Account activity': {
    sub: 'Stay on top of your reservations, account activity, and legal info, such as our Terms of Service.',
    channels: [
      { label: 'Email', checked: true, disabled: true },
      { label: 'SMS', checked: false }
    ]
  },
  'Listing activity': {
    sub: 'Stay organised with notifications about all your bookings.',
    channels: [
      { label: 'Email', checked: true, disabled: true },
      { label: 'SMS', checked: true }
    ]
  },
  'Guest policies': {
    sub: 'Keep up to date on important info about using Airbnb.',
    channels: [
      { label: 'Email', checked: true, disabled: true },
      { label: 'SMS', checked: false }
    ]
  },
  'Host policies': {
    sub: 'Get updates about changes to Airbnb rules and policies, plus tax and regulatory updates.',
    channels: [
      { label: 'Email', checked: true, disabled: true },
      { label: 'SMS', checked: false }
    ]
  },
  'Reminders': {
    sub: 'Never miss important reminders about your reservations and account activity.',
    channels: [
      { label: 'Email', checked: true },
      { label: 'SMS', checked: false }
    ]
  },
  'Messages': {
    sub: 'Never miss important messages from your Hosts or guests.',
    channels: [
      { label: 'Email', checked: true },
      { label: 'SMS', checked: false }
    ]
  }
};

document.addEventListener('click', function (e) {
  const editLink = e.target.closest('.as-notif-edit');
  if (!editLink) return;
  e.preventDefault();

  const item = editLink.closest('.as-notif-item');
  const label = item.querySelector('.as-notif-label').textContent.trim();
  const data = notifEditData[label];
  if (!data) return;

  document.getElementById('notifEditModalTitle').textContent = label;
  document.getElementById('notifEditModalSub').textContent = data.sub;

  const togglesWrap = document.getElementById('notifEditModalToggles');
  togglesWrap.innerHTML = '';
  data.channels.forEach(function (channel) {
    const row = document.createElement('div');
    row.className = 'notif-modal-toggle-row';
    const checkedAttr = channel.checked ? 'checked' : '';
    const disabledAttr = channel.disabled ? 'disabled' : '';
    const labelClass = channel.disabled ? 'notif-modal-toggle-label notif-modal-toggle-label-disabled' : 'notif-modal-toggle-label';
    row.innerHTML = `
      <span class="${labelClass}">${channel.label}</span>
      <label class="as-toggle">
        <input type="checkbox" ${checkedAttr} ${disabledAttr}>
        <span class="as-toggle-slider"></span>
      </label>
    `;
    togglesWrap.appendChild(row);
  });

  document.getElementById('notifEditModal').style.display = 'flex';
});

document.getElementById('notifEditModalClose')?.addEventListener('click', function () {
  document.getElementById('notifEditModal').style.display = 'none';
});


document.addEventListener('click', function (e) {
  const tab = e.target.closest('.ls-tab[data-taxtab]');
  if (!tab) return;
  const parent = tab.closest('.as-panel');
  if (!parent) return;

  parent.querySelectorAll('.ls-tab[data-taxtab]').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');

  const tabName = tab.dataset.taxtab;
  const taxpayersContent = parent.querySelector('#asTaxTaxpayersTab');
  const documentsContent = parent.querySelector('#asTaxDocumentsTab');
  if (taxpayersContent) taxpayersContent.style.display = tabName === 'taxpayers' ? 'block' : 'none';
  if (documentsContent) documentsContent.style.display = tabName === 'documents' ? 'block' : 'none';
});


// ===== Open flows from Taxes panel buttons =====
document.getElementById('openTaxInfoFlowBtn')?.addEventListener('click', function () {
  document.getElementById('taxInfoFlow').style.display = 'flex';
});
document.getElementById('openVatFlowBtn')?.addEventListener('click', function () {
  document.getElementById('vatFlow').style.display = 'flex';
});

// ===== Open tax info modal =====
document.getElementById('openTaxInfoFlowBtn')?.addEventListener('click', function () {
  document.getElementById('taxInfoModal').style.display = 'flex';
});

document.getElementById('openVatFlowBtn')?.addEventListener('click', function () {
  document.getElementById('vatFlow').style.display = 'flex';
});

// ===== TAX INFO MODAL STEPS =====
function taxInfoGoToStep(stepId) {
  document.querySelectorAll('#taxInfoModal .tax-flow-step').forEach(s => s.classList.remove('active'));
  document.getElementById(stepId).classList.add('active');
  taxInfoUpdateNextState();
}

function taxInfoUpdateNextState() {
  const step1Active = document.getElementById('taxInfoStep1').classList.contains('active');
  const nextBtn = document.getElementById('taxInfoNextBtn');
  if (step1Active) {
    nextBtn.disabled = !document.querySelector('input[name="taxInfoCountry"]:checked');
    nextBtn.textContent = 'Continue';
  } else {
    nextBtn.disabled = !document.querySelector('input[name="taxInfoForm"]:checked');
    nextBtn.textContent = 'Continue';
  }
}

document.querySelectorAll('input[name="taxInfoCountry"], input[name="taxInfoForm"]').forEach(function (input) {
  input.addEventListener('change', taxInfoUpdateNextState);
});

document.getElementById('taxInfoNextBtn').addEventListener('click', function () {
  const step1Active = document.getElementById('taxInfoStep1').classList.contains('active');
  if (step1Active) {
    taxInfoGoToStep('taxInfoStep2');
  } else {
    document.getElementById('taxInfoModal').style.display = 'none';
    taxInfoGoToStep('taxInfoStep1');
    document.querySelectorAll('input[name="taxInfoCountry"], input[name="taxInfoForm"]').forEach(i => i.checked = false);
  }
});

function taxInfoCloseModal() {
  document.getElementById('taxInfoModal').style.display = 'none';
  taxInfoGoToStep('taxInfoStep1');
  document.querySelectorAll('input[name="taxInfoCountry"], input[name="taxInfoForm"]').forEach(i => i.checked = false);
}
document.getElementById('taxInfoModalClose').addEventListener('click', taxInfoCloseModal);
document.getElementById('taxInfoCancelBtn').addEventListener('click', taxInfoCloseModal);

// ===== VAT custom country dropdown =====
document.getElementById('vatCountryDropdownBtn')?.addEventListener('click', function (e) {
  e.stopPropagation();
  document.getElementById('vatCountryDropdownList').classList.toggle('open');
});

document.getElementById('vatCountryDropdownList')?.addEventListener('click', function (e) {
  const item = e.target.closest('.tax-dropdown-item');
  if (!item) return;

  document.querySelectorAll('#vatCountryDropdownList .tax-dropdown-item').forEach(i => i.classList.remove('selected'));
  item.classList.add('selected');

  document.getElementById('vatCountryDropdownLabel').textContent = item.dataset.value;
  document.getElementById('vatCountryDropdownList').classList.remove('open');

  // keep a hidden value in sync for the existing validation code
  vatSelectedCountry = item.dataset.value;
  vatUpdateSubmitState();
});

document.addEventListener('click', function () {
  document.getElementById('vatCountryDropdownList')?.classList.remove('open');
});

let vatSelectedCountry = '';

// ===== VAT FLOW =====
function vatGoToStep(stepId) {
  document.querySelectorAll('#vatFlow .tax-flow-step').forEach(s => s.classList.remove('active'));
  document.getElementById(stepId).classList.add('active');
  document.getElementById('vatBackBtn').style.visibility = stepId === 'vatStep1' ? 'hidden' : 'visible';
  vatUpdateSubmitState();
}

function vatUpdateSubmitState() {
  const step1Active = document.getElementById('vatStep1').classList.contains('active');
  const btn = document.getElementById('vatSubmitBtn');
  if (step1Active) {
    btn.disabled = !vatSelectedCountry;
    btn.textContent = 'Next';
  } else {
    const name = document.getElementById('vatTaxpayerName').value.trim();
    const vatId = document.getElementById('vatIdNumber').value.trim();
    const line1 = document.getElementById('vatAddressLine1').value.trim();
    btn.disabled = !(name && vatId && line1);
    btn.textContent = 'Submit';
  }
}


['vatTaxpayerName', 'vatIdNumber', 'vatAddressLine1', 'vatCity', 'vatPostcode'].forEach(function (id) {
  document.getElementById(id).addEventListener('input', vatUpdateSubmitState);
});

// Sync the address country display with the Step 1 selection when entering Step 2
document.getElementById('vatSubmitBtn').addEventListener('click', function () {
  const step1Active = document.getElementById('vatStep1').classList.contains('active');
  if (step1Active) {
    document.getElementById('vatAddressCountryLabel').textContent = vatSelectedCountry;
    vatGoToStep('vatStep2');
  } else {
    document.getElementById('vatFlow').style.display = 'none';
    vatGoToStep('vatStep1');
  }
});

document.getElementById('vatBackBtn').addEventListener('click', function () {
  vatGoToStep('vatStep1');
});

document.getElementById('vatExitBtn').addEventListener('click', function () {
  document.getElementById('vatFlow').style.display = 'none';
  vatGoToStep('vatStep1');
});

document.addEventListener('click', function (e) {
  const tab = e.target.closest('.ls-tab[data-paytab]');
  if (!tab) return;
  const parent = tab.closest('.as-panel');
  if (!parent) return;

  parent.querySelectorAll('.ls-tab[data-paytab]').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');

  const tabName = tab.dataset.paytab;
  const map = {
    payments: 'asPayPaymentsTab',
    payouts: 'asPayPayoutsTab',
    servicefee: 'asPayServiceFeeTab',
    donations: 'asPayDonationsTab'
  };
  Object.values(map).forEach(function (id) {
    const el = parent.querySelector('#' + id);
    if (el) el.style.display = 'none';
  });
  const active = parent.querySelector('#' + map[tabName]);
  if (active) active.style.display = 'block';
});

// Enable Service fee Save button once a different option is picked
document.querySelectorAll('input[name="serviceFeeOption"]').forEach(function (input) {
  input.addEventListener('change', function () {
    document.getElementById('serviceFeeSaveBtn').disabled = false;
  });
});

// Enable Donation Save button once a percentage is picked
document.querySelectorAll('input[name="donationPct"]').forEach(function (input) {
  input.addEventListener('change', function () {
    document.getElementById('donationSaveBtn').disabled = false;
  });
});

// FAQ rows toggle chevron direction (visual only for now)
document.addEventListener('click', function (e) {
  const row = e.target.closest('.as-faq-row');
  if (!row) return;
  const icon = row.querySelector('i');
  icon.classList.toggle('bi-chevron-down');
  icon.classList.toggle('bi-chevron-up');
});

document.getElementById('openBookingSetupModalBtn')?.addEventListener('click', function () {
  document.getElementById('bookingSetupModal').style.display = 'flex';
});

document.getElementById('bookingSetupModalClose')?.addEventListener('click', function () {
  document.getElementById('bookingSetupModal').style.display = 'none';
});

// Enable "Add work email" once a valid-looking email is typed
document.getElementById('workEmailInput')?.addEventListener('input', function () {
  const val = this.value.trim();
  document.getElementById('addWorkEmailBtn').disabled = !(val.includes('@') && val.includes('.'));
});

// Enable Save/Copy on custom profile URL once something is typed
document.getElementById('customProfileUrlInput')?.addEventListener('input', function () {
  const hasValue = this.value.trim().length > 0;
  document.getElementById('proUrlSaveBtn').disabled = !hasValue;
  document.getElementById('proUrlCopyBtn').disabled = !hasValue;
});

document.getElementById('proUrlCopyBtn')?.addEventListener('click', function () {
  const val = document.getElementById('customProfileUrlInput').value.trim();
  if (val) {
    navigator.clipboard.writeText('Airbnb.co.in/p/' + val);
  }
});

/* ============================================
   BECOME A HOST FLOW
============================================ */
const HF_STRUCTURE_TYPES = [
  ["bi-house", "House"], ["bi-building", "Flat/apartment"], ["bi-archive", "Barn"],
  ["bi-cup", "Bed & breakfast"], ["bi-water", "Boat"], ["bi-shield", "Cabin"],
  ["bi-truck", "Campervan/motorhome"], ["bi-columns", "Casa particular"], ["bi-bank2", "Castle"],
  ["bi-triangle", "Cave"], ["bi-box-seam", "Container"], ["bi-house-door", "Cycladic home"],
  ["bi-house-gear", "Dammuso"], ["bi-house-door", "Dome"], ["bi-tree", "Earth home"],
  ["bi-flower1", "Farm"], ["bi-house-heart", "Guest house"], ["bi-building", "Hotel"],
  ["bi-water", "Houseboat"], ["bi-house", "Minsu"], ["bi-house-door", "Riad"],
  ["bi-house", "Ryokan"], ["bi-house-door", "Shepherd's hut"], ["bi-triangle", "Tent"],
  ["bi-house-door", "Tiny home"], ["bi-building", "Tower"], ["bi-tree", "Tree house"],
  ["bi-house", "Trullo"], ["bi-house-gear", "Windmill"], ["bi-house-door", "Yurt"]
];

const hfState = {
  step: "intro1",
  structure: null,
  privacy: null,
  guests: 4,
  bedrooms: 1,
  beds: 1,
  bathrooms: 1
};


function hfFormatToday() {
  const d = new Date();
  const day = d.getDate();
  const month = d.toLocaleString('en-GB', { month: 'long' });
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}

function hfBuildStructureGrid() {
  const grid = document.getElementById('hfStructureGrid');
  grid.innerHTML = '';
  HF_STRUCTURE_TYPES.forEach(([icon, name]) => {
    const card = document.createElement('div');
    card.className = 'hf-type-card';
    card.dataset.value = name;
    card.innerHTML = `<i class="bi ${icon}"></i><span>${name}</span>`;
    card.addEventListener('click', () => {
      document.querySelectorAll('.hf-type-card.selected').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      hfState.structure = name;
      hfUpdateNextState();
    });
    grid.appendChild(card);
  });
}

function hfOpenFlow() {
  document.getElementById('hostFlowOverlay').style.display = 'block';
  document.body.style.overflow = 'hidden';
  document.getElementById('hfListingDate').textContent = `Your listing started on ${hfFormatToday()}`;
  document.getElementById('hfWelcome').style.display = 'block';
  document.getElementById('hfStepFlow').style.display = 'none';
}

function hfCloseFlow() {
  document.getElementById('hostFlowOverlay').style.display = 'none';
  document.body.style.overflow = '';
}



const HF_STEPS = [
  "intro1", "structure", "privacy-type", "location", "precise-location", "basics",
  "intro2", "amenities", "photos", "title", "highlights", "description",
  "instant-book", "pricing", "discount", "legal", "know-your-customer"
];
const HF_STEP_GROUPS = {
  "intro1":0,"structure":0,"privacy-type":0,"location":0,"precise-location":0,"basics":0,
  "intro2":1,"amenities":1,"photos":1,"title":1,"highlights":1,"description":1,
  "instant-book":2,"pricing":2,"discount":2,"legal":2,"know-your-customer":2
};

// ---- Amenities data ----
const HF_AMENITIES = {
  "Basics": [
    ["bi-snow2", "Air conditioning"], ["bi-basket2", "Essentials", "Towels, bed sheets, soap and toilet paper"],
    ["bi-box", "Fridge"], ["bi-thermometer-half", "Heating"], ["bi-droplet-half", "Hot water"],
    ["bi-cup-hot", "Kitchen"], ["bi-tv", "TV"], ["bi-arrow-repeat", "Tumble dryer"],
    ["bi-arrow-repeat", "Washing machine"], ["bi-wifi", "Wifi"]
  ],
  "Popular": [
    ["bi-cup", "Coffee maker"], ["bi-egg-fried", "Cooking basics", "Pots and pans, oil, salt and pepper"],
    ["bi-wind", "Hairdryer"], ["bi-bookmark", "Hangers"], ["bi-lightning", "Iron"], ["bi-droplet", "Shampoo"]
  ],
  "Features": [
    ["bi-app", "Cot"], ["bi-laptop", "Dedicated workspace"], ["bi-ev-front", "EV charger"],
    ["bi-p-square", "Free parking on premises"], ["bi-bicycle", "Gym"], ["bi-droplet-fill", "Hot tub"],
    ["bi-fire", "Indoor fireplace"], ["bi-umbrella", "Outdoor furniture"], ["bi-water", "Pool"]
  ],
  "Location": [
    ["bi-tsunami", "Beach access"], ["bi-water", "Waterfront"]
  ],
  "Safety": [
    ["bi-shield-exclamation", "Carbon monoxide alarm"], ["bi-fire", "Smoke alarm"]
  ]
};
const hfSelectedAmenities = new Set();

function hfBuildAmenities() {
  const wrap = document.getElementById('hfAmenitiesWrap');
  wrap.innerHTML = '';
  Object.entries(HF_AMENITIES).forEach(([section, items]) => {
    const title = document.createElement('h2');
    title.className = 'hf-amenity-section-title';
    title.textContent = section;
    wrap.appendChild(title);

    const grid = document.createElement('div');
    grid.className = 'hf-amenity-grid';
    items.forEach(([icon, name, sub]) => {
      const card = document.createElement('div');
      card.className = 'hf-amenity-card';
      card.dataset.name = name;
      card.innerHTML = `<i class="bi ${icon}"></i><span class="hf-amenity-name">${name}</span>${sub ? `<span class="hf-amenity-sub">${sub}</span>` : ''}`;
      card.addEventListener('click', () => {
        card.classList.toggle('selected');
        if (card.classList.contains('selected')) hfSelectedAmenities.add(name);
        else hfSelectedAmenities.delete(name);
      });
      grid.appendChild(card);
    });
    wrap.appendChild(grid);
  });
}

// ---- Photos ----
let hfPhotos = []; // array of object URLs
let hfPendingUploadFiles = [];

function hfRenderPhotos() {
  const empty = document.getElementById('hfPhotoEmpty');
  const grid = document.getElementById('hfPhotoGrid');
  const title = document.getElementById('hfPhotosTitle');
  const desc = document.getElementById('hfPhotosDesc');

  if (hfPhotos.length === 0) {
    empty.style.display = 'block';
    grid.style.display = 'none';
    title.textContent = "Add some photos of your house";
    desc.textContent = "You'll need 5 photos to get started. You can add more or make changes later.";
  } else {
    empty.style.display = 'none';
    grid.style.display = 'grid';
    title.textContent = hfPhotos.length < 5 ? "Choose at least 5 photos" : "Choose at least 5 photos";
    desc.textContent = "Drag to reorder";

    grid.innerHTML = '';
    hfPhotos.forEach((url, i) => {
      const tile = document.createElement('div');
      tile.className = 'hf-photo-tile';
      tile.innerHTML = `
        ${i === 0 ? '<div class="hf-photo-cover-badge">Cover Photo</div>' : ''}
        <img src="${url}" alt="">
        <div class="hf-photo-tile-menu"><i class="bi bi-three-dots"></i></div>
      `;
      grid.appendChild(tile);
    });
    const addTile = document.createElement('div');
    addTile.className = 'hf-photo-add-more-tile';
    addTile.innerHTML = `<i class="bi bi-plus-lg" style="font-size:20px;"></i><span>Add more</span>`;
    addTile.addEventListener('click', hfOpenUploadModal);
    grid.appendChild(addTile);
  }
  hfUpdateNextState();
}

function hfOpenUploadModal() {
  hfPendingUploadFiles = [];
  document.getElementById('hfUploadModalOverlay').style.display = 'flex';
  document.getElementById('hfUploadSelectedCount').textContent = 'No items selected';
  document.getElementById('hfUploadUploadBtn').disabled = true;
}
function hfCloseUploadModal() {
  document.getElementById('hfUploadModalOverlay').style.display = 'none';
}

document.getElementById('hfAddPhotosBtn').addEventListener('click', hfOpenUploadModal);
document.getElementById('hfUploadModalClose').addEventListener('click', hfCloseUploadModal);
document.getElementById('hfUploadDoneBtn').addEventListener('click', hfCloseUploadModal);
document.getElementById('hfUploadModalAddMore').addEventListener('click', () => document.getElementById('hfPhotoFileInput').click());
document.getElementById('hfUploadBrowseBtn').addEventListener('click', () => document.getElementById('hfPhotoFileInput').click());

document.getElementById('hfPhotoFileInput').addEventListener('change', function () {
  hfPendingUploadFiles = Array.from(this.files);
  document.getElementById('hfUploadSelectedCount').textContent = `${hfPendingUploadFiles.length} item(s) selected`;
  document.getElementById('hfUploadUploadBtn').disabled = hfPendingUploadFiles.length === 0;
});

document.getElementById('hfUploadUploadBtn').addEventListener('click', function () {
  hfPendingUploadFiles.forEach(file => {
    hfPhotos.push(URL.createObjectURL(file));
  });
  hfPendingUploadFiles = [];
  document.getElementById('hfPhotoFileInput').value = '';
  hfCloseUploadModal();
  hfRenderPhotos();
});

// drag and drop
const hfDropzone = document.getElementById('hfUploadDropzone');
hfDropzone.addEventListener('dragover', e => { e.preventDefault(); hfDropzone.style.borderColor = '#222'; });
hfDropzone.addEventListener('dragleave', () => { hfDropzone.style.borderColor = '#ddd'; });
hfDropzone.addEventListener('drop', e => {
  e.preventDefault();
  hfDropzone.style.borderColor = '#ddd';
  hfPendingUploadFiles = Array.from(e.dataTransfer.files);
  document.getElementById('hfUploadSelectedCount').textContent = `${hfPendingUploadFiles.length} item(s) selected`;
  document.getElementById('hfUploadUploadBtn').disabled = hfPendingUploadFiles.length === 0;
});

// ---- Title ----
document.getElementById('hfTitleInput').addEventListener('input', function () {
  document.getElementById('hfTitleCharCount').textContent = this.value.length;
  hfUpdateNextState();
});

// ---- Highlights ----
const HF_HIGHLIGHTS = [
  ["bi-emoji-smile", "Peaceful"], ["bi-lamp", "Unique"], ["bi-people", "Family-friendly"],
  ["bi-building", "Stylish"], ["bi-geo-alt", "Central"], ["bi-arrows-angle-expand", "Spacious"]
];
const hfSelectedHighlights = new Set();
function hfBuildHighlights() {
  const grid = document.getElementById('hfHighlightsGrid');
  grid.innerHTML = '';
  HF_HIGHLIGHTS.forEach(([icon, name]) => {
    const pill = document.createElement('div');
    pill.className = 'hf-highlight-pill';
    pill.innerHTML = `<i class="bi ${icon}"></i><span>${name}</span>`;
    pill.addEventListener('click', () => {
      if (pill.classList.contains('selected')) {
        pill.classList.remove('selected');
        hfSelectedHighlights.delete(name);
      } else if (hfSelectedHighlights.size < 2) {
        pill.classList.add('selected');
        hfSelectedHighlights.add(name);
      }
    });
    grid.appendChild(pill);
  });
}

// ---- Description ----
document.getElementById('hfDescriptionInput').addEventListener('input', function () {
  document.getElementById('hfDescCharCount').textContent = this.value.length;
  hfUpdateNextState();
});


function hfRenderStep() {
  document.querySelectorAll('.hf-step').forEach(s => s.classList.remove('active'));
  document.querySelector(`.hf-step[data-step="${hfState.step}"]`).classList.add('active');

  const idx = HF_STEPS.indexOf(hfState.step);
  document.getElementById('hfBackBtn').disabled = idx === 0;

  const currentGroup = HF_STEP_GROUPS[hfState.step];
  const segs = document.querySelectorAll('.hf-progress-seg');
  segs.forEach((seg, i) => {
    if (i < currentGroup) {
      seg.classList.add('filled');
      seg.style.width = '100%'; // fully filled past groups
    } else if (i === currentGroup) {
      // partial fill within current group based on position in HF_STEPS
      const groupStepIndices = HF_STEPS.filter(s => HF_STEP_GROUPS[s] === currentGroup);
      const posInGroup = groupStepIndices.indexOf(hfState.step);
      const pct = ((posInGroup + 1) / groupStepIndices.length) * 100;
      seg.classList.add('filled');
      seg.style.setProperty('--fill-pct', pct + '%');
      seg.style.background = `linear-gradient(to right, #222 ${pct}%, #ddd ${pct}%)`;
    } else {
      seg.classList.remove('filled');
      seg.style.background = '#ddd';
    }
  });

  hfUpdateNextState();
  window.scrollTo(0, 0);
}

function hfUpdateNextState() {
  const nextBtn = document.getElementById('hfNextBtn');
  if (hfState.step === "structure") {
    nextBtn.disabled = !hfState.structure;
  } else if (hfState.step === "privacy-type") {
    nextBtn.disabled = !hfState.privacy;
  } else if (hfState.step === "photos") {
    nextBtn.disabled = hfPhotos.length < 5;
  } else if (hfState.step === "title") {
    nextBtn.disabled = document.getElementById('hfTitleInput').value.trim().length === 0;
  } else if (hfState.step === "description") {
    nextBtn.disabled = document.getElementById('hfDescriptionInput').value.trim().length === 0;
  } else if (hfState.step === "know-your-customer") {
    nextBtn.disabled = false; // or add real validation later
  }
  else {
    nextBtn.disabled = false;
  }
}

function hfGoToStepFlow() {
  document.getElementById('hfWelcome').style.display = 'none';
  document.getElementById('hfStepFlow').style.display = 'block';
  hfState.step = "intro1";
  hfBuildStructureGrid();
  hfBuildAmenities();
  hfBuildHighlights();
  hfBuildDiscounts();
  hfRenderPhotos();
  hfRecalcPricing();
  hfRenderStep();
}

document.getElementById('hfCreateNewListing').addEventListener('click', hfGoToStepFlow);
document.getElementById('hfFinishListingCard').addEventListener('click', hfGoToStepFlow);
document.getElementById('hfExitBtn').addEventListener('click', hfCloseFlow);
document.getElementById('hfSaveExitBtn').addEventListener('click', hfCloseFlow);


document.getElementById('hfBackBtn').addEventListener('click', () => {
  const idx = HF_STEPS.indexOf(hfState.step);
  if (idx > 0) {
    hfState.step = HF_STEPS[idx - 1];
    hfRenderStep();
  }
});

document.getElementById('hfNextBtn').addEventListener('click', () => {
  const idx = HF_STEPS.indexOf(hfState.step);
  if (idx < HF_STEPS.length - 1) {
    hfState.step = HF_STEPS[idx + 1];
    hfRenderStep();
  } else {
    // Flow complete — save the listing
    const titleInput = document.getElementById('hfTitleInput');
    hfCreatedListings.push({
      title: titleInput ? titleInput.value.trim() : 'Untitled listing',
      coverPhoto: (typeof hfPhotos !== 'undefined' && hfPhotos.length > 0) ? hfPhotos[0] : '',
      type: hfState.structure || 'Home',
      location: 'Nagpur, India' // static for now, matches your demo address
    });
    hfRenderListingsPanel();
    hfCloseFlow();
  }
});

// Privacy type selection
document.querySelectorAll('.hf-privacy-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.hf-privacy-card.selected').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    hfState.privacy = card.dataset.value;
    hfUpdateNextState();
  });
});
// default select "entire place" like the screenshot shows it pre-selected
document.querySelector('.hf-privacy-card[data-value="entire"]').classList.add('selected');
hfState.privacy = "entire";

// Counters
const HF_COUNT_MIN = { guests: 1, bedrooms: 0, beds: 1, bathrooms: 0.5 };
document.querySelectorAll('.hf-counter-row').forEach(row => {
  const key = row.dataset.count;
  const valEl = row.querySelector('.hf-counter-val');
  const minusBtn = row.querySelector('.hf-minus');
  const plusBtn = row.querySelector('.hf-plus');

  function refresh() {
    valEl.textContent = hfState[key];
    minusBtn.disabled = hfState[key] <= HF_COUNT_MIN[key];
  }

  minusBtn.addEventListener('click', () => {
    if (hfState[key] > HF_COUNT_MIN[key]) {
      hfState[key] -= 1;
      refresh();
    }
  });
  plusBtn.addEventListener('click', () => {
    hfState[key] += 1;
    refresh();
  });
  refresh();
});

// Precise location toggle (visual only, no logic needed downstream yet)
document.getElementById('hfPreciseToggle').addEventListener('change', function () {
  // hfState.preciseLocation = this.checked;
});

// Wire up the trigger from the logged-in menu
document.getElementById('becomeHostMenuItemLoggedIn').addEventListener('click', function () {
  menuDropdownLoggedIn.classList.remove('open');
  hfOpenFlow();
});


// ---- Booking settings ----
document.querySelectorAll('.hf-booking-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.hf-booking-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    hfState.bookingSetting = card.dataset.value;
  });
});

// ---- Pricing state ----
const hfPricing = { base: 1680, weekendPct: 5 };
const SERVICE_FEE_RATE = 0.141;

function hfFormatMoney(n) { return Math.round(n).toLocaleString('en-IN'); }

function hfRecalcPricing() {
  document.getElementById('hfBasePriceDisplay').textContent = hfFormatMoney(hfPricing.base);
  const weekendAmt = hfPricing.base * (1 + hfPricing.weekendPct / 100);
  document.getElementById('hfWeekendPctDisplay').textContent = (hfPricing.weekendPct >= 0 ? '+' : '') + hfPricing.weekendPct + '%';
  document.getElementById('hfWeekendAmtDisplay').textContent = `₹${hfFormatMoney(weekendAmt)} for Fri and Sat`;
}

document.getElementById('hfBasePriceCard').addEventListener('click', () => {
  document.getElementById('hfBasePriceModalOverlay').style.display = 'flex';
  document.getElementById('hfBasePriceStepper').style.display = 'none';
  hfSyncBasePriceModal();
});
document.getElementById('hfBasePriceModalClose').addEventListener('click', () => {
  document.getElementById('hfBasePriceModalOverlay').style.display = 'none';
});
document.getElementById('hfBasePriceDone').addEventListener('click', () => {
  document.getElementById('hfBasePriceModalOverlay').style.display = 'none';
  hfRecalcPricing();
});
document.getElementById('hfBasePriceEditBtn').addEventListener('click', () => {
  document.getElementById('hfBasePriceStepper').style.display = 'flex';
});
document.getElementById('hfBasePriceMinus').addEventListener('click', () => {
  hfPricing.base = Math.max(500, hfPricing.base - 50);
  hfSyncBasePriceModal();
});
document.getElementById('hfBasePricePlus').addEventListener('click', () => {
  hfPricing.base += 50;
  hfSyncBasePriceModal();
});
document.getElementById('hfGuestPriceToggle').addEventListener('click', () => {
  const box = document.getElementById('hfPriceBreakdownBox');
  box.style.display = box.style.display === 'none' ? 'block' : 'none';
});
function hfSyncBasePriceModal() {
  document.getElementById('hfBasePriceModalVal').textContent = hfFormatMoney(hfPricing.base);
  document.getElementById('hfBasePriceStepperVal').textContent = hfFormatMoney(hfPricing.base);
  const fee = hfPricing.base * SERVICE_FEE_RATE;
  const guestPrice = hfPricing.base + fee;
  document.getElementById('hfGuestPriceVal').textContent = hfFormatMoney(guestPrice);
  document.getElementById('hfBdBase').textContent = hfFormatMoney(hfPricing.base);
  document.getElementById('hfBdFee').textContent = hfFormatMoney(fee);
  document.getElementById('hfBdTotal').textContent = hfFormatMoney(guestPrice);
  document.getElementById('hfBdEarn').textContent = hfFormatMoney(hfPricing.base - hfPricing.base * 0.03);
}

document.getElementById('hfWeekendCard').addEventListener('click', () => {
  document.getElementById('hfWeekendModalOverlay').style.display = 'flex';
  document.getElementById('hfWeekendSlider').value = hfPricing.weekendPct;
  hfSyncWeekendModal();
});
document.getElementById('hfWeekendModalClose').addEventListener('click', () => {
  document.getElementById('hfWeekendModalOverlay').style.display = 'none';
});
document.getElementById('hfWeekendDone').addEventListener('click', () => {
  document.getElementById('hfWeekendModalOverlay').style.display = 'none';
  hfRecalcPricing();
});
document.getElementById('hfWeekendSlider').addEventListener('input', function () {
  hfPricing.weekendPct = parseInt(this.value);
  hfSyncWeekendModal();
});
function hfSyncWeekendModal() {
  const pct = hfPricing.weekendPct;
  document.getElementById('hfWeekendPctBig').textContent = (pct >= 0 ? '+' : '') + pct + '%';
  const amt = hfPricing.base * (1 + pct / 100);
  document.getElementById('hfWeekendAmtBig').textContent = `₹${hfFormatMoney(amt)} for Fri and Sat`;
}

// ---- Discounts ----
const HF_DISCOUNTS = [
  { pct: "20%", title: "New listing promotion", sub: "Offer 20% off your first 3 bookings" },
  { pct: "6%", title: "Last-minute discount", sub: "For stays booked 14 days or less before arrival" },
  { pct: "10%", title: "Weekly discount", sub: "For stays of 7 nights or more" },
  { pct: "20%", title: "Monthly discount", sub: "For stays of 28 nights or more" }
];
const hfDiscountsEnabled = new Set(HF_DISCOUNTS.map(d => d.title));

function hfBuildDiscounts() {
  const list = document.getElementById('hfDiscountList');
  list.innerHTML = '';
  HF_DISCOUNTS.forEach(d => {
    const card = document.createElement('div');
    card.className = 'hf-discount-card';
    card.innerHTML = `
      <div class="hf-discount-pct">${d.pct}</div>
      <div><div class="hf-discount-title">${d.title}</div><div class="hf-discount-sub">${d.sub}</div></div>
      <div class="hf-discount-check"><i class="bi bi-check-lg"></i></div>
    `;
    const check = card.querySelector('.hf-discount-check');
    check.addEventListener('click', () => {
      if (hfDiscountsEnabled.has(d.title)) {
        hfDiscountsEnabled.delete(d.title);
        check.style.background = '#fff';
        check.style.border = '1px solid #ddd';
        check.style.color = '#fff';
      } else {
        hfDiscountsEnabled.add(d.title);
        check.style.background = '#222';
        check.style.border = 'none';
        check.style.color = '#fff';
      }
    });
    list.appendChild(card);
  });
}

// ---- Know your customer ----
document.querySelectorAll('.hf-kyc-business-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.hf-kyc-business-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    hfState.hostingAsBusiness = btn.dataset.value;
  });
});

// ---- Hosting listing page ----
function hfOpenHostingListingPage() {
  document.getElementById('hostingListingPage').style.display = 'block';
  document.getElementById('hostingListingPhoto').src = hfPhotos[0] || '';
  document.getElementById('hostingListingTitle').textContent = document.getElementById('hfTitleInput').value || 'Untitled listing';
  document.getElementById('hostingListingDate').textContent = hfFormatToday();
}
const hostingSwitchBackBtn = document.getElementById('hostingSwitchBack');
if (hostingSwitchBackBtn) {
  hostingSwitchBackBtn.addEventListener('click', () => {
    document.getElementById('hostingListingPage').style.display = 'none';
  });
}


//conform and pay button (Reserve)
document.querySelector('.po-reserve-btn').addEventListener('click', cpOpenPage);

function cpOpenPage() {
  document.getElementById('propertyOverlay').style.display = 'none';
  document.getElementById('confirmPayPage').style.display = 'block';
  document.body.style.overflow = 'hidden';

  document.getElementById('cpListingImg').src = document.getElementById('od-main-img').src;
  document.getElementById('cpListingTitle').textContent = document.getElementById('od-title').textContent;
  document.getElementById('cpListingRating').textContent = document.getElementById('od-rating2').textContent;
}

document.getElementById('cpBackBtn').addEventListener('click', () => {
  document.getElementById('confirmPayPage').style.display = 'none';
  document.getElementById('propertyOverlay').style.display = 'block';
});


//
// ---- Step 2 (Proceed to payment) opens after step 1 ----
document.getElementById('cpNextBtn').addEventListener('click', function () {
  document.querySelector('.cp-step-card').innerHTML = `
    <h3>1. Add a profile photo</h3>
    <div class="cp-info-row" style="border:none; padding:0; margin:0;">
      <div><div class="cp-info-label">Added successfully</div></div>
      <button class="cp-change-btn">Change</button>
    </div>
  `;
  const nextCard = document.querySelectorAll('.cp-step-card')[1];
  nextCard.classList.remove('cp-step-collapsed');
  nextCard.innerHTML = `
    <h3>2. Proceed to payment</h3>
    <p class="cp-step-desc">You'll be directed to Razorpay to complete payment.</p>
    <hr class="cp-divider">
    <p style="font-size:14px; margin-bottom:20px;">By selecting the button, I agree to the <a href="#">booking terms</a>.</p>
    <button id="cpConfirmPayBtn" style="width:100%; background:linear-gradient(90deg,#E00B41,#D70466); color:#fff; border:none; border-radius:10px; padding:16px; font-weight:700; font-size:16px; cursor:pointer;">Confirm and pay</button>
  `;
  document.getElementById('cpConfirmPayBtn').addEventListener('click', cpStartPaymentFlow);
});

// ---- Phone number modal ----
function cpStartPaymentFlow() {
  document.getElementById('cpPhoneInput').value = '';
  document.getElementById('cpPhoneConfirmBtn').disabled = true;
  document.getElementById('cpPhoneModalOverlay').style.display = 'flex';
}
document.getElementById('cpPhoneModalClose').addEventListener('click', () => {
  document.getElementById('cpPhoneModalOverlay').style.display = 'none';
});
document.getElementById('cpPhoneInput').addEventListener('input', function () {
  this.value = this.value.replace(/\D/g, '').slice(0, 10);
  document.getElementById('cpPhoneConfirmBtn').disabled = this.value.length !== 10;
});
document.getElementById('cpPhoneConfirmBtn').addEventListener('click', function () {
  const phone = document.getElementById('cpPhoneInput').value;
  document.getElementById('cpOtpPhoneDisplay').textContent = `+91 ${phone.slice(0,5)} ${phone.slice(5)}`;
  document.getElementById('cpPhoneModalOverlay').style.display = 'none';
  cpOpenOtpModal();
});

// ---- OTP modal ----
function cpOpenOtpModal() {
  document.querySelectorAll('.cp-otp-box').forEach(b => b.value = '');
  document.getElementById('cpOtpContinueBtn').disabled = true;
  document.getElementById('cpOtpModalOverlay').style.display = 'flex';
  document.querySelector('.cp-otp-box').focus();
}
document.getElementById('cpOtpModalClose').addEventListener('click', () => {
  document.getElementById('cpOtpModalOverlay').style.display = 'none';
});
const cpOtpBoxes = document.querySelectorAll('.cp-otp-box');
cpOtpBoxes.forEach((box, i) => {
  box.addEventListener('input', function () {
    this.value = this.value.replace(/\D/g, '').slice(0, 1);
    if (this.value && cpOtpBoxes[i + 1]) cpOtpBoxes[i + 1].focus();
    const allFilled = Array.from(cpOtpBoxes).every(b => b.value.length === 1);
    document.getElementById('cpOtpContinueBtn').disabled = !allFilled;
  });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'Backspace' && !this.value && cpOtpBoxes[i - 1]) cpOtpBoxes[i - 1].focus();
  });
});
document.getElementById('cpOtpResend').addEventListener('click', (e) => e.preventDefault());
document.getElementById('cpOtpContinueBtn').addEventListener('click', function () {
  document.getElementById('cpOtpModalOverlay').style.display = 'none';
  cpShowLoading();
});

// ---- Loading ----
function cpShowLoading() {
  document.getElementById('cpLoadingOverlay').style.display = 'flex';
  setTimeout(() => {
    document.getElementById('cpLoadingOverlay').style.display = 'none';
    cpOpenPaymentModal();
  }, 2200);
}

// ---- Payment modal (fake Razorpay) ----
let cpPayTimerInterval;
function cpOpenPaymentModal() {
  const total = document.getElementById('cpTotalAmt')?.textContent || '₹0.00';
  document.getElementById('cpPayAmount').textContent = total;
  document.getElementById('cpPayOverlay').style.display = 'flex';

  document.querySelectorAll('.cp-pay-tab').forEach(t => t.classList.remove('active'));
  document.querySelector('.cp-pay-tab[data-tab="upi"]').classList.add('active');
  document.querySelectorAll('.cp-pay-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('cpPayPanelUpi').classList.add('active');

  cpStartTimers();
}
document.getElementById('cpPayClose').addEventListener('click', () => {
  document.getElementById('cpPayOverlay').style.display = 'none';
  clearInterval(cpPayTimerInterval);
});
document.querySelectorAll('.cp-pay-tab').forEach(tab => {
  tab.addEventListener('click', function () {
    document.querySelectorAll('.cp-pay-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    document.querySelectorAll('.cp-pay-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('cpPayPanel' + this.dataset.tab.charAt(0).toUpperCase() + this.dataset.tab.slice(1)).classList.add('active');
  });
});

function cpStartTimers() {
  let qrSeconds = 10 * 60;
  let footerSeconds = 15 * 60;
  clearInterval(cpPayTimerInterval);
  function fmt(s) {//600 = 10:00
    const m = Math.floor(s / 60), sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  }
  document.getElementById('cpPayQrTimer').textContent = fmt(qrSeconds);
  document.getElementById('cpPayFooterTimer').textContent = fmt(footerSeconds);
  cpPayTimerInterval = setInterval(() => { // decrese the timer
    qrSeconds--; footerSeconds--;
    if (qrSeconds < 0) qrSeconds = 0;
    if (footerSeconds < 0) { footerSeconds = 0; clearInterval(cpPayTimerInterval); }
    document.getElementById('cpPayQrTimer').textContent = fmt(qrSeconds);
    document.getElementById('cpPayFooterTimer').textContent = fmt(footerSeconds);
  }, 1000);
}

document.getElementById('cpCardContinueBtn').addEventListener('click', function () {
  document.getElementById('cpPayOverlay').style.display = 'none';
  clearInterval(cpPayTimerInterval);
  alert('Booking confirmed! (demo)');
});


document.getElementById('cpBankSearch').addEventListener('input', function () {
  const query = this.value.trim().toLowerCase();
  document.querySelectorAll('.cp-bank-row').forEach(row => {
    row.style.display = row.dataset.bank.includes(query) ? 'flex' : 'none';
  });
});



/* HOSTING DASHBOARD */
function hdOpenDashboard() {
  document.getElementById('hostingDashboard').style.display = 'block';
  document.body.style.overflow = 'hidden';
  document.getElementById('hdServiceFeeModal').style.display = 'flex';
}

// Wire up every existing "Switch to hosting" trigger
['switchToHostingLink'].forEach(function (id) {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', function (e) {
    e.preventDefault();
    hdOpenDashboard();
  });
});

const hdServiceFeeModalClose = document.getElementById('hdServiceFeeModalClose');
if (hdServiceFeeModalClose) {
  hdServiceFeeModalClose.addEventListener('click', function () {
    document.getElementById('hdServiceFeeModal').style.display = 'none';
  });
}

const hdServiceFeeGetStartedBtn = document.getElementById('hdServiceFeeGetStartedBtn');
if (hdServiceFeeGetStartedBtn) {
  hdServiceFeeGetStartedBtn.addEventListener('click', function () {
    document.getElementById('hdServiceFeeModal').style.display = 'none';
  });
}

const hostingDashLogo = document.getElementById('hostingDashLogo');
if (hostingDashLogo) {
  hostingDashLogo.addEventListener('click', function () {
    document.getElementById('hostingDashboard').style.display = 'none';
    document.body.style.overflow = '';
  });
}

const switchToTravellingLink = document.getElementById('switchToTravellingLink');
if (switchToTravellingLink) {
  switchToTravellingLink.addEventListener('click', function () {
    document.getElementById('hostingDashboard').style.display = 'none';
    document.body.style.overflow = '';
  });
}

// Today / Calendar tab switching
document.querySelectorAll('.hd-tab[data-hdpanel]').forEach(function (tab) {
  tab.addEventListener('click', function () {
    document.querySelectorAll('.hd-tab').forEach(t => {
      t.classList.remove('active');
      t.style.textDecoration = 'none';
      t.style.color = '#717171';
      t.style.fontWeight = '500';
    });
    this.classList.add('active');
    this.style.textDecoration = 'underline';
    this.style.textUnderlineOffset = '8px';
    this.style.color = '#222';
    this.style.fontWeight = '600';

    document.getElementById('hdTodayPanel').style.display = this.dataset.hdpanel === 'today' ? 'block' : 'none';
    document.getElementById('hdCalendarPanel').style.display = this.dataset.hdpanel === 'calendar' ? 'block' : 'none';
    document.getElementById('hdListingsPanel').style.display = this.dataset.hdpanel === 'listings' ? 'block' : 'none';
    if (this.dataset.hdpanel === 'calendar') hdRenderCalendar();
    if (this.dataset.hdpanel === 'listings') hfRenderListingsPanel();
  });
});

const hdMessagesTab = document.getElementById('hdMessagesTab');
if (hdMessagesTab) {
  hdMessagesTab.addEventListener('click', function () {
    document.getElementById('messagesPage').style.display = 'block';
    document.body.style.overflow = 'hidden';
  });
}

/* ---- Calendar grid ---- */
/* ---- Calendar grid — navigable month view ---- */
let hdCalYear = 2026;
let hdCalMonth = 5; // June (0-indexed)

const HD_MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function hdGetPriceForDay(year, month, day) {
  // simple deterministic mock pricing so it feels "real" and varies by date
  const seed = (year + month * 31 + day) % 10;
  if (seed >= 8) return '₹1.8K';
  if (seed >= 5) return '₹1.7K';
  return '₹1.6K';
}

function hdRenderCalendar() {
  const grid = document.getElementById('hdCalGrid');
  document.getElementById('hdCalMonthLabel').textContent = HD_MONTH_NAMES[hdCalMonth] + ' ' + hdCalYear;
  grid.innerHTML = '';

  const firstDay = new Date(hdCalYear, hdCalMonth, 1).getDay();
  const daysInMonth = new Date(hdCalYear, hdCalMonth + 1, 0).getDate();

  const today = new Date(2026, 5, 20); // fixed "today" reference to match your app's demo date
  const isCurrentMonth = (hdCalYear === today.getFullYear() && hdCalMonth === today.getMonth());

  for (let i = 0; i < firstDay; i++) {
    grid.appendChild(document.createElement('div'));
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement('div');
    const price = hdGetPriceForDay(hdCalYear, hdCalMonth, d);
    const isToday = isCurrentMonth && d === today.getDate();
    cell.style.cssText = 'border:1px solid #ebebeb; border-radius:8px; padding:10px; min-height:70px;';
    cell.innerHTML = `<div style="font-weight:${isToday ? '700' : '500'};">
        ${isToday ? `<span style="background:#E00B41;color:#fff;border-radius:50%;padding:2px 8px;">${d}</span>` : d}
      </div><div style="margin-top:20px; font-size:14px;">${price}</div>`;
    grid.appendChild(cell);
  }
}

const hdCalPrevBtn = document.getElementById('hdCalPrevBtn');
if (hdCalPrevBtn) {
  hdCalPrevBtn.addEventListener('click', function () {
    hdCalMonth--;
    if (hdCalMonth < 0) { hdCalMonth = 11; hdCalYear--; }
    hdRenderCalendar();
  });
}

const hdCalNextBtn = document.getElementById('hdCalNextBtn');
if (hdCalNextBtn) {
  hdCalNextBtn.addEventListener('click', function () {
    hdCalMonth++;
    if (hdCalMonth > 11) { hdCalMonth = 0; hdCalYear++; }
    hdRenderCalendar();
  });
}

/* ---- Sidebar list <-> detail toggling ---- */
document.querySelectorAll('.hd-side-row[data-detail]').forEach(function (row) {
  row.addEventListener('click', function () {
    document.getElementById('hdSideList').style.display = 'none';
    document.getElementById('hdDetail' + capitalize(this.dataset.detail)).style.display = 'block';
  });
});

document.querySelectorAll('.hd-detail-back').forEach(function (btn) {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.hd-side-detail').forEach(d => d.style.display = 'none');
    document.getElementById('hdSideList').style.display = 'block';
  });
});

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

$(function () {

  // ---- Reusable validators ----
  function isValidIndianPhone(num) {
    return /^[6-9]\d{9}$/.test(num.trim());
  }
  function isValidGmail(email) {
    return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email.trim());
  }

  function showFieldError($input, message) {
    $input.addClass('cp-input-error');
    let $err = $input.next('.cp-field-error-msg');
    if (!$err.length) {
      $err = $('<div class="cp-field-error-msg"></div>').insertAfter($input);
    }
    $err.text(message).show();
  }
  function clearFieldError($input) {
    $input.removeClass('cp-input-error');
    $input.next('.cp-field-error-msg').hide();
  }

  // ============================================
  // 1. LOGIN OVERLAY — phone/email field
  // ============================================
  $('#loginPhoneInput').on('input', function () {
    const val = $(this).val().trim();
    const isEmail = val.includes('@');

    if (val === '') {
      clearFieldError($(this));
      return;
    }

    if (isEmail) {
      isValidGmail(val) ? clearFieldError($(this)) : showFieldError($(this), 'Please enter a valid Gmail address (must end with @gmail.com)');
      return;
    }

    // Only treat as a phone attempt if it's pure digits
    if (/^\d+$/.test(val)) {
      if (val.length === 10) {
        isValidIndianPhone(val) ? clearFieldError($(this)) : showFieldError($(this), 'Enter a valid 10-digit Indian mobile number (starts with 6-9)');
      } else {
        clearFieldError($(this)); // no error while still typing
      }
    } else {
      clearFieldError($(this));
    }
  });

  const loginContinueBtnEl = document.getElementById('loginContinueBtn');
  if (loginContinueBtnEl) {
    loginContinueBtnEl.addEventListener('click', function (e) {
      const val = $('#loginPhoneInput').val().trim();
      const isEmail = val.includes('@');
      let valid = false;

      if (isEmail) {
        valid = isValidGmail(val);
        if (!valid) showFieldError($('#loginPhoneInput'), 'Please enter a valid Gmail address (must end with @gmail.com)');
      } else {
        valid = isValidIndianPhone(val);
        if (!valid) showFieldError($('#loginPhoneInput'), 'Enter a valid 10-digit Indian mobile number (starts with 6-9)');
      }

      if (!valid) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, true);
  }

  // ============================================
  // 2. CONFIRM & PAY — phone number modal (cpPhoneInput)
  // ============================================
  $('#cpPhoneInput').on('input', function () {
    const val = $(this).val();
    if (val.length === 10) {
      isValidIndianPhone(val) ? clearFieldError($(this)) : showFieldError($(this), 'Enter a valid Indian mobile number (starts with 6-9)');
    } else {
      clearFieldError($(this));
    }
    const valid = val.length === 10 && isValidIndianPhone(val);
    $('#cpPhoneConfirmBtn').prop('disabled', !valid);
  });

  $('#cpPhoneConfirmBtn').on('click', function (e) {
    const val = $('#cpPhoneInput').val().trim();
    const valid = val.length === 10 && isValidIndianPhone(val);
    if (!valid) {
      showFieldError($('#cpPhoneInput'), 'Enter a valid 10-digit Indian mobile number (starts with 6-9)');
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  });

  // ============================================
  // 3. BECOME A HOST — Know Your Customer email (if added later)
  // ============================================
  $(document).on('input', '#hfKycEmail', function () {
    const val = $(this).val().trim();
    if (val === '') { clearFieldError($(this)); return; }
    isValidGmail(val) ? clearFieldError($(this)) : showFieldError($(this), 'Please enter a valid Gmail address (must end with @gmail.com)');
  });

});


/* ---- Hosting Dashboard slide-in Menu ---- */
const hdMenuBtn = document.querySelector('#hostingDashboard .hd-menu');
const hdMenuOverlay = document.getElementById('hdMenuOverlay');
const hdMenuPanel = document.getElementById('hdMenuPanel');
const hdMenuCloseBtn = document.getElementById('hdMenuCloseBtn');

function hdOpenMenu() {
  hdMenuOverlay.style.display = 'block';
  // force reflow so the transition actually plays
  void hdMenuPanel.offsetWidth;
  hdMenuPanel.style.transform = 'translateX(0)';
}

function hdCloseMenu() {
  hdMenuPanel.style.transform = 'translateX(100%)';
  setTimeout(function () {
    hdMenuOverlay.style.display = 'none';
  }, 300);
}

if (hdMenuBtn) {
  hdMenuBtn.addEventListener('click', function (e) {
    e.preventDefault();
    hdOpenMenu();
  });
}

if (hdMenuCloseBtn) {
  hdMenuCloseBtn.addEventListener('click', hdCloseMenu);
}

if (hdMenuOverlay) {
  hdMenuOverlay.addEventListener('click', function (e) {
    if (e.target === hdMenuOverlay) hdCloseMenu();
  });
}

// Languages & currency reuses your existing lang overlay
const hdMenuAccountSettingsItem = document.getElementById('hdMenuAccountSettingsItem');
if (hdMenuAccountSettingsItem) {
  hdMenuAccountSettingsItem.addEventListener('click', function () {
    hdCloseMenu();
    document.getElementById('accountSettingsPage').style.display = 'flex';
    document.body.style.overflow = 'hidden';
  });
} else {
  console.warn('hdMenuAccountSettingsItem not found — check the id is on the HTML element');
}

// Return to hosting dashboard when the language modal closes (instead of nothing/homepage)
const closeLangModalBtn = document.getElementById('closeLangModal');
if (closeLangModalBtn) {
  closeLangModalBtn.addEventListener('click', function () {
    if (document.getElementById('hostingDashboard').style.display !== 'none') {
      // no-op, dashboard already showing underneath since we never hid it
    }
  });
}


/* ---- Menu sub-panel navigation ---- */
function hdMenuShowView(viewId) {
  ['hdMenuMainView', 'hdMenuResourcesView', 'hdMenuGetHelpView'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.style.display = (id === viewId) ? 'block' : 'none';
  });
  const backBtn = document.getElementById('hdMenuBackBtn');
  if (backBtn) backBtn.style.display = (viewId === 'hdMenuMainView') ? 'none' : 'block';
}

const hdMenuBackBtn = document.getElementById('hdMenuBackBtn');
if (hdMenuBackBtn) {
  hdMenuBackBtn.addEventListener('click', function () {
    hdMenuShowView('hdMenuMainView');
  });
}

// find your existing "Hosting resources" row and wire it
document.querySelectorAll('#hdMenuMainView .hd-menu-item').forEach(function (item) {
  if (item.textContent.trim().includes('Hosting resources')) {
    item.addEventListener('click', function () {
      hdMenuShowView('hdMenuResourcesView');
    });
  }
});

// find your existing "Get help" row and wire it
const hdMenuHelpItem = document.getElementById('hdMenuHelpItem');
if (hdMenuHelpItem) {
  hdMenuHelpItem.removeEventListener('click', hdMenuHelpItem._oldHandler); // safe if none attached before
  hdMenuHelpItem.addEventListener('click', function () {
    hdMenuShowView('hdMenuGetHelpView');
  });
}

// Reset to main view whenever menu is reopened
const originalHdOpenMenu = hdOpenMenu;
hdOpenMenu = function () {
  hdMenuShowView('hdMenuMainView');
  originalHdOpenMenu();
};

/* ---- Find a co-host page ---- */
document.querySelectorAll('#hdMenuMainView .hd-menu-item').forEach(function (item) {
  if (item.textContent.trim().includes('Find a co-host')) {
    item.addEventListener('click', function () {
      hdCloseMenu();
      document.getElementById('findCoHostPage').style.display = 'block';
      document.body.style.overflow = 'hidden';
    });
  }
});

const findCoHostExitBtn = document.getElementById('findCoHostExitBtn');
if (findCoHostExitBtn) {
  findCoHostExitBtn.addEventListener('click', function () {
    document.getElementById('findCoHostPage').style.display = 'none';
    document.body.style.overflow = '';
  });
}

document.getElementById('hdMenuReferHostItem').addEventListener('click', function () {
  hdCloseMenu();
  document.getElementById('hostingDashboard').style.display = 'none';
  document.getElementById('referHostPage').style.display = 'block';
  document.body.style.overflow = 'hidden';
});



/* ============================================
   FIND A CO-HOST FLOW
============================================ */
const CH_STEPS = ["intro", "listing", "location", "helptype", "message"];
const chState = { step: "intro", listing: null, location: null, helpType: null, message: "" };

function chRenderStep() {
  document.querySelectorAll('.ch-step').forEach(s => s.classList.remove('active'));
  document.querySelector(`.ch-step[data-chstep="${chState.step}"]`).classList.add('active');
  document.getElementById('chBackBtn').style.visibility = (chState.step === 'intro') ? 'hidden' : 'visible';
  chUpdateNextState();
  document.getElementById('findCoHostPage').scrollTop = 0;
}

function chUpdateNextState() {
  const nextBtn = document.getElementById('chNextBtn');
  let valid = true;
  let label = 'Next';

  if (chState.step === 'intro') {
    valid = true;
    label = 'Get started';
  } else if (chState.step === 'listing') {
    valid = !!chState.listing;
  } else if (chState.step === 'location') {
    valid = !!chState.location;
  } else if (chState.step === 'helptype') {
    valid = !!chState.helpType;
  } else if (chState.step === 'message') {
    valid = true; // optional field
    label = 'Submit';
  }

  nextBtn.textContent = label;
  nextBtn.disabled = !valid;
  nextBtn.style.background = valid ? '#222' : '#dddddd';
  nextBtn.style.color = valid ? '#fff' : '#a0a0a0';
  nextBtn.style.cursor = valid ? 'pointer' : 'not-allowed';
}

document.getElementById('chNextBtn').addEventListener('click', function () {
  const idx = CH_STEPS.indexOf(chState.step);
  if (idx < CH_STEPS.length - 1) {
    chState.step = CH_STEPS[idx + 1];
    chRenderStep();
  } else {
    // Submit — final step
    document.getElementById('findCoHostPage').style.display = 'none';
    document.body.style.overflow = '';
    alert('Request sent to co-hosts!'); // replace with real submit logic later
  }
});

document.getElementById('chBackBtn').addEventListener('click', function () {
  const idx = CH_STEPS.indexOf(chState.step);
  if (idx > 0) {
    chState.step = CH_STEPS[idx - 1];
    chRenderStep();
  }
});

// Listing selection
document.querySelectorAll('.ch-listing-card').forEach(function (card) {
  card.addEventListener('click', function () {
    document.querySelectorAll('.ch-listing-card').forEach(c => {
      c.classList.remove('selected');
      c.style.borderColor = '#ddd';
      c.style.borderWidth = '1px';
    });
    card.classList.add('selected');
    card.style.borderColor = '#222';
    card.style.borderWidth = '2px';
    chState.listing = card.dataset.value;
    chUpdateNextState();
  });
});

// Location input
const chLocationInput = document.getElementById('chLocationInput');
if (chLocationInput) {
  chLocationInput.addEventListener('input', function () {
    chState.location = this.value.trim() || null;
    chUpdateNextState();
  });
  chLocationInput.addEventListener('change', function () {
    if (this.value.trim()) {
      document.getElementById('chMapIframe').src =
        `https://maps.google.com/maps?q=${encodeURIComponent(this.value.trim())}&z=13&output=embed`;
    }
  });
}

// Help type selection
document.querySelectorAll('.ch-help-card').forEach(function (card) {
  card.addEventListener('click', function () {
    document.querySelectorAll('.ch-help-card').forEach(c => {
      c.classList.remove('selected');
      c.style.borderColor = '#ddd';
      c.style.borderWidth = '1px';
    });
    card.classList.add('selected');
    card.style.borderColor = '#222';
    card.style.borderWidth = '2px';
    chState.helpType = card.dataset.value;
    chUpdateNextState();
  });
});

// Message textarea
const chMessageInput = document.getElementById('chMessageInput');
if (chMessageInput) {
  chMessageInput.addEventListener('input', function () {
    chState.message = this.value;
    document.getElementById('chMessageCharsLeft').textContent = 300 - this.value.length;
  });
}

// Entry point from hosting menu
document.querySelectorAll('#hdMenuMainView .hd-menu-item').forEach(function (item) {
  if (item.textContent.trim().includes('Find a co-host')) {
    item.addEventListener('click', function () {
      hdCloseMenu();
      chState.step = 'intro';
      chState.listing = null;
      chState.location = null;
      chState.helpType = null;
      chState.message = '';
      document.getElementById('findCoHostPage').style.display = 'block';
      document.body.style.overflow = 'hidden';
      chRenderStep();
    });
  }
});

document.getElementById('findCoHostExitBtn').addEventListener('click', function () {
  document.getElementById('findCoHostPage').style.display = 'none';
  document.body.style.overflow = '';
});

// Safety net: ensure button state is correct even if opened outside the normal entry point
// Safety net: since script.js loads at the end of <body>, the DOM is already ready — call directly
if (document.getElementById('findCoHostPage')) {
  chRenderStep();
}




/* ============================================
   REFER A HOST
============================================ */
document.getElementById('hdMenuReferHostItem').addEventListener('click', function () {
  hdCloseMenu();
  document.getElementById('hostingDashboard').style.display = 'none';
  document.getElementById('referHostPage').style.display = 'block';
  document.body.style.overflow = 'hidden';
});

document.getElementById('referHostLogo').addEventListener('click', function () {
  document.getElementById('referHostPage').style.display = 'none';
  document.body.style.overflow = '';
  document.getElementById('hostingDashboard').style.display = 'block';
});

// Type card selection
document.querySelectorAll('.refer-type-card').forEach(function (card) {
  card.addEventListener('click', function () {
    document.querySelectorAll('.refer-type-card').forEach(c => {
      c.classList.remove('selected');
      c.style.borderColor = '#ddd';
      c.style.borderWidth = '1px';
    });
    card.classList.add('selected');
    card.style.borderColor = '#222';
    card.style.borderWidth = '2px';
  });
});

// Share modal
document.getElementById('referShareBtn').addEventListener('click', function () {
  document.getElementById('referShareModal').style.display = 'flex';
});
document.getElementById('referShareModalClose').addEventListener('click', function () {
  document.getElementById('referShareModal').style.display = 'none';
});
document.querySelectorAll('.refer-share-option').forEach(function (opt) {
  opt.addEventListener('click', function () {
    if (opt.dataset.action === 'copy') {
      navigator.clipboard?.writeText('https://airbnb.co.in/rp/zanshumm2');
    }
  });
});

// Customise link modal
document.getElementById('referCustomiseLinkBtn').addEventListener('click', function () {
  document.getElementById('referCustomLinksModal').style.display = 'flex';
});
document.getElementById('referCustomLinksModalClose').addEventListener('click', function () {
  document.getElementById('referCustomLinksModal').style.display = 'none';
});
document.getElementById('referCopyCustomLinkBtn').addEventListener('click', function () {
  navigator.clipboard?.writeText('https://airbnb.co.in/rp/zanshumm2');
});

// QR modal
document.getElementById('referQrBtn').addEventListener('click', function () {
  referRenderQr();
  document.getElementById('referQrModal').style.display = 'flex';
});
document.getElementById('referQrModalClose').addEventListener('click', function () {
  document.getElementById('referQrModal').style.display = 'none';
});
document.getElementById('referQrShareBtn').addEventListener('click', function () {
  navigator.clipboard?.writeText('https://airbnb.co.in/rp/zanshumm2');
});

// Close modals on backdrop click
[['referShareModal'], ['referCustomLinksModal'], ['referQrModal']].forEach(function ([id]) {
  const el = document.getElementById(id);
  el.addEventListener('click', function (e) {
    if (e.target === el) el.style.display = 'none';
  });
});

/* Simple deterministic fake QR pattern — 29x29 grid, no image embedded */
function referRenderQr() {
  const svg = document.getElementById('referQrSvg');
  const size = 29;
  let cells = '';
  let seed = 42;
  function rand() {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return (seed % 100) / 100;
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // finder patterns (corners) drawn solid to look QR-like
      const inTopLeft = x < 7 && y < 7;
      const inTopRight = x >= size - 7 && y < 7;
      const inBottomLeft = x < 7 && y >= size - 7;
      let filled;
      if (inTopLeft || inTopRight || inBottomLeft) {
        const lx = inTopRight ? x - (size - 7) : x;
        const ly = inBottomLeft ? y - (size - 7) : y;
        filled = (lx === 0 || lx === 6 || ly === 0 || ly === 6 || (lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4));
      } else {
        filled = rand() > 0.55;
      }
      if (filled) {
        cells += `<rect x="${x}" y="${y}" width="1" height="1" fill="#000"/>`;
      }
    }
  }
  svg.innerHTML = `<rect x="0" y="0" width="${size}" height="${size}" fill="#fff"/>` + cells;
}




/* ============================================
   HOSTED LISTINGS STORE (in-memory, resets on refresh)
============================================ */
const hfCreatedListings = [];

function hfRenderListingsPanel() {
  const panel = document.getElementById('hdListingsPanel');
  if (!panel) return;

  if (hfCreatedListings.length === 0) {
    panel.innerHTML = `<div style="display:flex; align-items:center; justify-content:center; height:60vh;">
      <h1 style="font-size:28px; font-weight:700; text-align:center;">Create your listing</h1>
    </div>`;
    return;
  }

  let html = `<div style="padding:24px 60px;">
    <h1 style="font-size:32px; font-weight:700; margin-bottom:24px;">Your listing</h1>
    <div style="display:flex; flex-wrap:wrap; gap:24px;">`;

  hfCreatedListings.forEach(function (listing) {
    html += `
      <div style="width:480px;">
        <div style="position:relative; border-radius:20px; overflow:hidden; height:360px; background:#f2f2f2;">
          <div style="position:absolute; top:12px; left:12px; background:#fff; padding:8px 14px; border-radius:999px; font-size:13px; font-weight:600; z-index:2;">Action required</div>
          <img src="${listing.coverPhoto || ''}" alt="" style="width:100%; height:100%; object-fit:cover;">
        </div>
        <div style="font-weight:700; margin-top:12px;">${listing.title || 'Untitled listing'}</div>
        <div style="color:#717171; font-size:14px;">${listing.type || 'Home'} in ${listing.location || 'your area'}</div>
      </div>`;
  });

  html += `</div></div>`;
  panel.innerHTML = html;
}


const loggedInReferHostItem = document.getElementById('loggedInReferHostItem');
if (loggedInReferHostItem) {
  loggedInReferHostItem.addEventListener('click', function () {
    menuDropdownLoggedIn.classList.remove('open');
    document.getElementById('referHostPage').style.display = 'block';
    document.body.style.overflow = 'hidden';
  });
}

const loggedInFindCoHostItem = document.getElementById('loggedInFindCoHostItem');
if (loggedInFindCoHostItem) {
  loggedInFindCoHostItem.addEventListener('click', function () {
    menuDropdownLoggedIn.classList.remove('open');
    chState.step = 'intro';
    chState.listing = null;
    chState.location = null;
    chState.helpType = null;
    chState.message = '';
    document.getElementById('findCoHostPage').style.display = 'block';
    document.body.style.overflow = 'hidden';
    chRenderStep();
  });
}



/* ============================================
   PER-CARD PRICE & RATING GENERATOR
============================================ */
(function () {
  // Deterministic pseudo-random generator so refreshing the page
  // doesn't change prices/ratings for the same card position
  function seededRandom(seed) {
    let x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }

  document.querySelectorAll('.property-card').forEach(function (card, index) {
    // Skip "see all" cards if they accidentally match this selector
    if (!card.querySelector('.price')) return;

    const seed = index + 1;

    // Price: random between ₹6,000 and ₹55,000, rounded to nearest 100
    const rawPrice = 6000 + seededRandom(seed) * 49000;
    const price = Math.round(rawPrice / 100) * 100;

    // Rating: random between 4.60 and 5.00
    const rawRating = 4.6 + seededRandom(seed * 7.3) * 0.4;
    const rating = rawRating.toFixed(2);

    // Store on the element for reuse when opening detail page
    card.dataset.genPrice = price;
    card.dataset.genRating = rating;

    // Update visible price text (keeps the ₹ icon, just changes the number)
    const priceEl = card.querySelector('.price');
    if (priceEl) {
      const icon = priceEl.querySelector('i');
      priceEl.innerHTML = '';
      if (icon) priceEl.appendChild(icon);
      priceEl.appendChild(document.createTextNode(price.toLocaleString('en-IN')));
    }

    // Update visible rating text
    const ratingEl = card.querySelector('.rating');
    if (ratingEl) {
      // Rebuild while preserving the dot + star icons
      const dotIcon = ratingEl.querySelector('.bi-dot');
      const starIcon = ratingEl.querySelector('.bi-star-fill');
      ratingEl.innerHTML = '';
      if (dotIcon) ratingEl.appendChild(dotIcon);
      if (starIcon) ratingEl.appendChild(starIcon);
      ratingEl.appendChild(document.createTextNode(' ' + rating));
    }
  });
})();


document.querySelectorAll('.property-card').forEach(function (card) {
  card.addEventListener('click', function (e) {
    if (e.target.closest('.heart-icon')) return; // don't open on heart click

    const price = card.dataset.price || card.dataset.genPrice;
    const rating = card.dataset.rating || card.dataset.genRating;

    // Populate the detail overlay's price fields
    const nightlyPrice = parseInt(price, 10);
    document.getElementById('od-price').textContent = '₹' + nightlyPrice.toLocaleString('en-IN');

    const oldPrice = Math.round(nightlyPrice * 1.3 / 100) * 100; // fake "was" price for strikethrough
    document.getElementById('od-old-price').textContent = '₹' + oldPrice.toLocaleString('en-IN');

    document.getElementById('od-rating2').textContent = rating;
    document.getElementById('poGuestFavRating').textContent = rating;
    document.getElementById('poRevScore').textContent = rating;

    // Booking card price breakdown (2 nights example, matches your screenshot layout)
    const subtotal = nightlyPrice * 2;
    const cleaningFee = 3500;
    const serviceFee = Math.round(subtotal * 0.084); // ~8.4% like your example
    const total = subtotal + cleaningFee + serviceFee;

    document.querySelector('.po-price-row span:first-child').textContent = `₹${nightlyPrice.toLocaleString('en-IN')} × 2 nights`;
    document.querySelectorAll('.po-price-row')[0].querySelector('span:last-child').textContent = '₹' + subtotal.toLocaleString('en-IN');
    document.querySelectorAll('.po-price-row')[1].querySelector('span:last-child').textContent = '₹' + cleaningFee.toLocaleString('en-IN');
    document.querySelectorAll('.po-price-row')[2].querySelector('span:last-child').textContent = '₹' + serviceFee.toLocaleString('en-IN');
    document.querySelector('.po-price-total span:last-child').textContent = '₹' + total.toLocaleString('en-IN');

    document.getElementById('propertyOverlay').style.display = 'block';
    document.body.style.overflow = 'hidden';
  });
});


$(document).on('click', '.msg-convo-item', function () {
  if (window.innerWidth <= 767) {
    $('.msg-layout').addClass('mobile-thread-open');
  }
});
$('#msgThreadBackBtn').on('click', function () {
  $('.msg-layout').removeClass('mobile-thread-open');
});