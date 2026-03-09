/* ===== LANGUAGE SYSTEM ===== */
let currentLang = "de";

const translations = {
  de: {
    "nav.villa": "Die Villa",
    "nav.gallery": "Galerie",
    "nav.amenities": "Ausstattung",
    "nav.location": "Umgebung",
    "nav.booking": "Buchen",
    "hero.tagline": "Sutivan · Insel Brač · Kroatien",
    "hero.title": "Luxury Villa Sutivan",
    "hero.subtitle": "Modernes Design trifft mediterrane Seele. Ihre private Oase mit beheiztem Salzwasserpool, nur 300 Meter vom kristallklaren Meer entfernt.",
    "hero.cta1": "Anfrage senden",
    "hero.cta2": "Auf Airbnb buchen",
    "villa.title": "Klares Design. Höchster Komfort.",
    "villa.p1": "Die Mian Villa in Sutivan verbindet zeitgenössische Architektur mit dem Charme der dalmatinischen Küste. Klare Linien, bodentiefe Glasfronten und natürliche Steinmauern schaffen ein außergewöhnliches Ambiente.",
    "villa.p2": "Auf zwei Ebenen bietet die Villa Platz für bis zu 6 Gäste in 3 Schlafzimmern – jedes mit eigenem Bad und privatem Balkon. Der offene Wohn- und Essbereich öffnet sich nahtlos zur Terrasse und dem beheizten Salzwasserpool.",
    "chip.guests": "6 Gäste",
    "chip.bedrooms": "3 Schlafzimmer",
    "chip.baths": "3.5 Bäder",
    "chip.sea": "300m zum Meer",
    "gallery.title": "Einblicke",
    "gallery.subtitle": "Entdecken Sie die Villa in Bildern – vom stilvollen Interieur bis zum mediterranen Außenbereich.",
    "gallery.cap1": "Pool & Terrasse bei Nacht",
    "gallery.cap2": "Wohn- & Essbereich",
    "gallery.cap3": "Master-Schlafzimmer",
    "gallery.cap4": "Terrasse am Tag",
    "gallery.cap5": "Küche",
    "amenities.title": "Ausstattung",
    "amenities.subtitle": "Alles, was Sie für einen perfekten Aufenthalt brauchen.",
    "amen.pool.title": "Beheizter Salzwasserpool",
    "amen.pool.desc": "Privater Pool mit Salzwasser, beheizt und 24/7 zugänglich. Sonnenliegen und Sonnenschirme am Pooldeck.",
    "amen.bbq.title": "Sommerküche & BBQ",
    "amen.bbq.desc": "Voll ausgestattete Außenküche mit Grill für unvergessliche Abende unter dem dalmatinischen Himmel.",
    "amen.bed.title": "3 En-Suite-Schlafzimmer",
    "amen.bed.desc": "Jedes Schlafzimmer verfügt über ein eigenes Bad mit Regendusche und einen privaten Balkon mit Blick ins Grüne.",
    "amen.smart.title": "Smart TVs & WLAN",
    "amen.smart.desc": "Smart TVs mit Netflix und Amazon Prime in jedem Raum. Schnelles WLAN in der gesamten Villa.",
    "amen.ev.title": "E-Auto Ladestation",
    "amen.ev.desc": "Eigene Ladestation für Elektrofahrzeuge direkt auf dem Grundstück. Zwei private Parkplätze.",
    "amen.garden.title": "Privater Garten",
    "amen.garden.desc": "Mediterraner Garten mit Olivenbäumen, Außendusche und überwachtem Außenbereich für maximale Sicherheit.",
    "loc.title": "Sutivan & die Insel Brač",
    "loc.p1": "Sutivan ist ein malerisches Fischerdorf an der Nordwestküste von Brač – der größten Insel Dalmatiens. Steinhäuser, Renaissancepaläste und eine lebendige Gastronomie erwarten Sie.",
    "loc.p2": "Die Insel bietet den berühmten Zlatni Rat Strand, den Gipfel Vidova Gora mit Panoramablick über die Adria, erstklassige Restaurants wie Konoba Bokuncin oder das Lemongarden, sowie Olivenöl-Verkostungen und Bootstouren zu den blauen Höhlen.",
    "loc.d1": "Meer & Kieselstrände — 300 m",
    "loc.d2": "Ortszentrum Sutivan — 5 Min. zu Fuß",
    "loc.d3": "Fähre Supetar – Split — 15 Min. Fahrt",
    "loc.d4": "Zlatni Rat (Bol) — 40 Min. Fahrt",
    "loc.d5": "Vidova Gora (778 m) — 35 Min. Fahrt",
    "book.title": "Reservierung & Kontakt",
    "book.subtitle": "Buchen Sie direkt über Airbnb oder senden Sie uns eine Anfrage für individuelle Arrangements und Sonderwünsche.",
    "book.checkin": "Check-in: 15:00 – 18:00 Uhr",
    "book.checkout": "Check-out: bis 11:00 Uhr",
    "book.airbnb": "Auf Airbnb buchen",
    "book.email": "E-Mail senden",
    "form.name": "Name",
    "form.email": "E-Mail",
    "form.checkin": "Anreise",
    "form.checkout": "Abreise",
    "form.guests": "Anzahl Gäste",
    "form.message": "Nachricht",
    "form.submit": "Anfrage senden",
    "form.success": "Vielen Dank! Ihre Anfrage wurde gesendet. Wir melden uns innerhalb von 24 Stunden.",
    "footer.brand": "Luxuriöse Lifestyle-Villa in Sutivan, Insel Brač, Kroatien. Verwaltet von Mian Blue Shore d.o.o.",
    "footer.nav": "Navigation",
    "footer.contact": "Kontakt"
  },
  en: {
    "nav.villa": "The Villa",
    "nav.gallery": "Gallery",
    "nav.amenities": "Amenities",
    "nav.location": "Location",
    "nav.booking": "Book",
    "hero.tagline": "Sutivan · Brač Island · Croatia",
    "hero.title": "Luxury Villa Sutivan",
    "hero.subtitle": "Modern design meets Mediterranean soul. Your private oasis with a heated saltwater pool, just 300 meters from the crystal-clear sea.",
    "hero.cta1": "Send inquiry",
    "hero.cta2": "Book on Airbnb",
    "villa.title": "Clean Design. Ultimate Comfort.",
    "villa.p1": "Mian Villa in Sutivan blends contemporary architecture with the charm of the Dalmatian coast. Clean lines, floor-to-ceiling glass fronts, and natural stone walls create an extraordinary ambiance.",
    "villa.p2": "Spread across two levels, the villa accommodates up to 6 guests in 3 bedrooms — each with its own en-suite bathroom and private balcony. The open living and dining area flows seamlessly onto the terrace and heated saltwater pool.",
    "chip.guests": "6 Guests",
    "chip.bedrooms": "3 Bedrooms",
    "chip.baths": "3.5 Bathrooms",
    "chip.sea": "300m to the Sea",
    "gallery.title": "Gallery",
    "gallery.subtitle": "Explore the villa through images — from stylish interiors to the Mediterranean outdoor spaces.",
    "gallery.cap1": "Pool & Terrace at Night",
    "gallery.cap2": "Living & Dining Area",
    "gallery.cap3": "Master Bedroom",
    "gallery.cap4": "Daytime Terrace",
    "gallery.cap5": "Kitchen",
    "amenities.title": "Amenities",
    "amenities.subtitle": "Everything you need for a perfect stay.",
    "amen.pool.title": "Heated Saltwater Pool",
    "amen.pool.desc": "Private saltwater pool, heated and accessible 24/7. Sun loungers and parasols on the pool deck.",
    "amen.bbq.title": "Summer Kitchen & BBQ",
    "amen.bbq.desc": "Fully equipped outdoor kitchen with grill for unforgettable evenings under the Dalmatian sky.",
    "amen.bed.title": "3 En-Suite Bedrooms",
    "amen.bed.desc": "Each bedroom features its own bathroom with rain shower and a private balcony overlooking the gardens.",
    "amen.smart.title": "Smart TVs & WiFi",
    "amen.smart.desc": "Smart TVs with Netflix and Amazon Prime in every room. High-speed WiFi throughout the villa.",
    "amen.ev.title": "EV Charging Station",
    "amen.ev.desc": "Dedicated electric vehicle charging station on-site. Two private parking spaces.",
    "amen.garden.title": "Private Garden",
    "amen.garden.desc": "Mediterranean garden with olive trees, outdoor shower, and monitored outdoor area for maximum security.",
    "loc.title": "Sutivan & Brač Island",
    "loc.p1": "Sutivan is a picturesque fishing village on the northwestern coast of Brač — Dalmatia's largest island. Stone houses, Renaissance palaces, and a vibrant dining scene await you.",
    "loc.p2": "The island offers the famous Zlatni Rat beach, the Vidova Gora summit with panoramic Adriatic views, acclaimed restaurants like Konoba Bokuncin and Lemongarden, olive oil tastings, and boat tours to the blue caves.",
    "loc.d1": "Sea & Pebble Beaches — 300 m",
    "loc.d2": "Sutivan Village Center — 5 min walk",
    "loc.d3": "Supetar – Split Ferry — 15 min drive",
    "loc.d4": "Zlatni Rat (Bol) — 40 min drive",
    "loc.d5": "Vidova Gora (778 m) — 35 min drive",
    "book.title": "Reservation & Contact",
    "book.subtitle": "Book directly via Airbnb or send us an inquiry for individual arrangements and special requests.",
    "book.checkin": "Check-in: 3:00 PM – 6:00 PM",
    "book.checkout": "Check-out: by 11:00 AM",
    "book.airbnb": "Book on Airbnb",
    "book.email": "Send Email",
    "form.name": "Name",
    "form.email": "Email",
    "form.checkin": "Arrival",
    "form.checkout": "Departure",
    "form.guests": "Number of Guests",
    "form.message": "Message",
    "form.submit": "Send Inquiry",
    "form.success": "Thank you! Your inquiry has been sent. We will get back to you within 24 hours.",
    "footer.brand": "Luxury lifestyle villa in Sutivan, Brač Island, Croatia. Managed by Mian Blue Shore d.o.o.",
    "footer.nav": "Navigation",
    "footer.contact": "Contact"
  }
};

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const els = document.querySelectorAll("[data-i18n]");
  els.forEach(function(el) {
    const key = el.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  // Update placeholders
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const guestsInput = document.getElementById("guests");
  const messageInput = document.getElementById("message");
  if (nameInput) nameInput.placeholder = lang === "de" ? "Ihr Name" : "Your name";
  if (emailInput) emailInput.placeholder = lang === "de" ? "ihre@email.com" : "your@email.com";
  if (guestsInput) guestsInput.placeholder = "1–6";
  if (messageInput) messageInput.placeholder = lang === "de" ? "Ihre Nachricht oder Sonderwünsche..." : "Your message or special requests...";

  // Update toggle button text
  var langBtn = document.querySelector(".lang-toggle");
  if (langBtn) langBtn.textContent = lang === "de" ? "EN" : "DE";
}

function toggleLanguage() {
  setLanguage(currentLang === "de" ? "en" : "de");
}

/* ===== DARK MODE TOGGLE ===== */
(function() {
  var t = document.querySelector("[data-theme-toggle]");
  var r = document.documentElement;
  var d = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  r.setAttribute("data-theme", d);
  if (t) {
    updateThemeIcon(t, d);
    t.addEventListener("click", function() {
      d = d === "dark" ? "light" : "dark";
      r.setAttribute("data-theme", d);
      t.setAttribute("aria-label", "Switch to " + (d === "dark" ? "light" : "dark") + " mode");
      updateThemeIcon(t, d);
    });
  }
  function updateThemeIcon(btn, theme) {
    if (theme === "dark") {
      btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
    } else {
      btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  }
})();

/* ===== HEADER SCROLL ===== */
(function() {
  var header = document.getElementById("header");
  var scrolled = false;
  window.addEventListener("scroll", function() {
    if (window.scrollY > 50 && !scrolled) {
      header.classList.add("header--scrolled");
      scrolled = true;
    } else if (window.scrollY <= 50 && scrolled) {
      header.classList.remove("header--scrolled");
      scrolled = false;
    }
  }, { passive: true });
})();

/* ===== MOBILE MENU ===== */
function toggleMobileMenu() {
  var menu = document.getElementById("mobileMenu");
  menu.classList.toggle("active");
}

/* ===== LIGHTBOX ===== */
function openLightbox(el) {
  var img = el.querySelector("img");
  if (!img) return;
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightboxImg");
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lb.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  var lb = document.getElementById("lightbox");
  lb.classList.remove("active");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") closeLightbox();
});

/* ===== FORM HANDLER ===== */
function handleFormSubmit(e) {
  e.preventDefault();
  var form = document.getElementById("contactForm");
  var success = document.getElementById("formSuccess");

  // Build mailto link with form data
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var checkin = document.getElementById("checkin").value;
  var checkout = document.getElementById("checkout").value;
  var guests = document.getElementById("guests").value;
  var message = document.getElementById("message").value;

  var subject = encodeURIComponent("Villa Anfrage von " + name);
  var body = encodeURIComponent(
    "Name: " + name + "\n" +
    "E-Mail: " + email + "\n" +
    "Anreise: " + checkin + "\n" +
    "Abreise: " + checkout + "\n" +
    "Gäste: " + guests + "\n\n" +
    "Nachricht:\n" + message
  );

  window.open("mailto:info@mian-villas.com?subject=" + subject + "&body=" + body, "_blank");

  form.style.display = "none";
  success.classList.add("active");
}
