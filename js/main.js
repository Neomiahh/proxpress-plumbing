const PHONE = "(470) 300-4122";
const PHONE_TEL = "tel:+14703004122";

const SERVICES = [
  {
    slug: "drain-cleaning",
    name: "Drain Cleaning & Unclogging",
    shortDesc: "Clear slow or blocked drains fast with professional equipment and lasting results.",
    icon: "💧",
    heroDesc:
      "Slow drains and stubborn clogs disrupt your daily routine and can lead to bigger plumbing problems if ignored. ProXpress Plumbing Atlanta uses professional-grade tools to clear buildup, restore full flow, and help prevent future blockages in kitchens, bathrooms, and main lines.",
    included: [
      "Kitchen, bathroom, and floor drain clearing",
      "Snaking and hydro-jetting for tough clogs",
      "Inspection for recurring blockage causes",
      "Safe removal of grease, hair, and debris buildup",
      "Post-service flow testing and cleanup",
    ],
  },
  {
    slug: "sewer-line",
    name: "Sewer Line Repair & Inspection",
    shortDesc: "Camera inspections and expert repairs to protect your home's main sewer line.",
    icon: "🔧",
    heroDesc:
      "Sewer line issues can cause backups, odors, and costly damage if left untreated. Our team performs thorough camera inspections to pinpoint problems and delivers reliable repairs that restore proper drainage and protect your property.",
    included: [
      "Video camera sewer line inspection",
      "Root intrusion and blockage identification",
      "Trenchless and traditional repair options",
      "Line cleaning and maintenance recommendations",
      "Full testing before we leave the job site",
    ],
  },
  {
    slug: "leak-detection",
    name: "Leak Detection & Pipe Repair",
    shortDesc: "Find hidden leaks early and fix damaged pipes before they cause major damage.",
    icon: "🔍",
    heroDesc:
      "Hidden leaks waste water, raise bills, and can damage walls, floors, and foundations. ProXpress uses proven detection methods to locate leaks accurately and performs durable pipe repairs that protect your home and your wallet.",
    included: [
      "Leak detection for walls, slabs, and ceilings",
      "Pipe repair and section replacement",
      "Water pressure and flow assessment",
      "Corrosion and fitting evaluation",
      "Preventive recommendations to avoid future leaks",
    ],
  },
  {
    slug: "toilet",
    name: "Toilet Repair & Replacement",
    shortDesc: "Fix running toilets, clogs, and leaks—or upgrade to a new efficient model.",
    icon: "🚽",
    heroDesc:
      "A malfunctioning toilet is more than an inconvenience—it wastes water and can lead to overflow damage. Whether you need a quick repair or a full replacement, our technicians work efficiently to restore reliable, worry-free performance.",
    included: [
      "Running toilet and flush mechanism repairs",
      "Clog removal and flange repairs",
      "Wax ring and seal replacement",
      "New toilet installation and haul-away",
      "Leak checks and proper sealing on every job",
    ],
  },
  {
    slug: "water-heater",
    name: "Water Heater Repair & Installation",
    shortDesc: "Restore hot water fast with expert tank and tankless water heater service.",
    icon: "🔥",
    heroDesc:
      "No hot water means no comfortable showers, clean dishes, or laundry. ProXpress diagnoses water heater problems quickly and provides dependable repairs or full installations for both traditional tanks and modern tankless systems.",
    included: [
      "Diagnostic testing for heating elements and thermostats",
      "Tank and tankless repair services",
      "New water heater installation and connection",
      "Sediment flushing and maintenance",
      "Safety valve and venting inspections",
    ],
  },
  {
    slug: "garbage-disposal",
    name: "Garbage Disposal Installation",
    shortDesc: "Professional installation and replacement for quiet, reliable kitchen disposals.",
    icon: "⚙️",
    heroDesc:
      "A properly installed garbage disposal makes kitchen cleanup easier and keeps your pipes clear. We install and replace disposals with correct wiring, mounting, and drainage connections for safe, long-lasting operation.",
    included: [
      "New garbage disposal installation",
      "Old unit removal and disposal",
      "Electrical and plumbing connection",
      "Leak testing after installation",
      "Usage and maintenance guidance for homeowners",
    ],
  },
  {
    slug: "water-softener",
    name: "Water Softener Repair",
    shortDesc: "Fix hard water problems with expert water softener diagnostics and repair.",
    icon: "💎",
    heroDesc:
      "Hard water causes scale buildup, appliance wear, and dry skin. If your water softener isn't performing, ProXpress identifies the issue and restores your system so your home enjoys cleaner, softer water again.",
    included: [
      "System diagnostics and salt bridge checks",
      "Valve, motor, and resin bed repairs",
      "Regeneration cycle troubleshooting",
      "Brine tank and line inspections",
      "Performance testing after service",
    ],
  },
  {
    slug: "sump-pump",
    name: "Sump Pump Repair & Replacement",
    shortDesc: "Keep your basement dry with reliable sump pump repair and installation.",
    icon: "🌊",
    heroDesc:
      "A failing sump pump puts your basement at risk during heavy rain and flooding. Our team repairs and replaces sump pumps to ensure your home stays protected when Atlanta weather turns severe.",
    included: [
      "Sump pump motor and switch repairs",
      "Full pump replacement and testing",
      "Backup battery system installation",
      "Discharge line inspection and clearing",
      "Flood prevention recommendations",
    ],
  },
  {
    slug: "gas-line",
    name: "Gas Line Services",
    shortDesc: "Safe gas line installation, repair, and leak detection by licensed professionals.",
    icon: "🔥",
    heroDesc:
      "Gas line work requires precision and safety above all else. ProXpress handles gas line installation, repairs, and leak detection with strict adherence to code so your appliances run safely and efficiently.",
    included: [
      "Gas line installation for appliances",
      "Leak detection and emergency shutoff",
      "Line repair and replacement",
      "Pressure testing and code compliance",
      "Appliance connection and safety checks",
    ],
  },
  {
    slug: "bath-kitchen",
    name: "Bathroom & Kitchen Plumbing",
    shortDesc: "Complete plumbing for remodels, upgrades, and fixture installations.",
    icon: "🛁",
    heroDesc:
      "Renovating a bathroom or kitchen requires plumbing that looks great and works flawlessly. From new faucets and sinks to full repiping, ProXpress delivers clean, code-compliant installations built to last.",
    included: [
      "Faucet, sink, and fixture installation",
      "Shower and tub plumbing connections",
      "Dishwasher and ice maker hookups",
      "Remodel and new construction rough-in",
      "Final testing and clean job site delivery",
    ],
  },
  {
    slug: "emergency",
    name: "Emergency Plumbing (24/7)",
    shortDesc: "Round-the-clock emergency plumbing when disasters strike at any hour.",
    icon: "🚨",
    heroDesc:
      "Plumbing emergencies don't wait for business hours. ProXpress Plumbing Atlanta is available 24/7 to respond to burst pipes, severe leaks, backups, and other urgent issues—day, night, weekends, and holidays.",
    included: [
      "24/7 emergency dispatch and response",
      "Burst pipe and major leak repair",
      "Sewer backup and overflow mitigation",
      "Temporary shutoff and damage control",
      "Permanent repair solutions once stabilized",
    ],
  },
];

const REVIEWS = [
  {
    text: "My laundry room pipe had a slow leak that I almost ignored. Their crew replaced the section securely and tested for further issues. I'm glad I acted quickly!",
    author: "Orion Blake",
  },
  {
    text: "Brian arrived on time and did a wonderful job. My problem was solved quickly. Extremely friendly and professional. They will be my go-to company for plumbing repairs.",
    author: "Altap Molla",
  },
  {
    text: "Amazing work on bathroom plumbing during our renovation. Everything was installed properly and tested well. No issues at all after completion.",
    author: "Axelle Guillaume",
  },
  {
    text: "They came to my house twice to remedy separate leaks. Just when expected. Honest and I didn't feel like I was overcharged.",
    author: "Thomas Zeje",
  },
  {
    text: "Quick responses, competitive pricing, and specialized knowledge. Incredibly helpful and well-informed.",
    author: "Jaydon Jacobi",
  },
  {
    text: "The bathroom drain needed deep cleaning. The plumber cleared old buildup carefully. Drainage improved a lot. Very noticeable change.",
    author: "Google User",
  },
];

function getBasePath() {
  const path = window.location.pathname;
  if (path.includes("/services/")) return "../";
  return "";
}

function renderHeader(activePage) {
  const base = getBasePath();
  const navItems = [
    { href: `${base}index.html`, label: "Home", id: "home" },
    { href: `${base}services.html`, label: "Services", id: "services" },
    { href: `${base}about.html`, label: "About", id: "about" },
    { href: `${base}reviews.html`, label: "Reviews", id: "reviews" },
    { href: `${base}contact.html`, label: "Contact", id: "contact" },
  ];

  return `
    <header class="site-header">
      <div class="container header-inner">
        <a href="${base}index.html" class="logo">ProXpress <span>Plumbing</span></a>
        <nav class="nav-links" id="navLinks">
          ${navItems
            .map(
              (item) =>
                `<a href="${item.href}" class="${activePage === item.id ? "active" : ""}">${item.label}</a>`
            )
            .join("")}
          <a href="${PHONE_TEL}" class="btn-call header-call-mobile">${PHONE}</a>
        </nav>
        <a href="${PHONE_TEL}" class="btn-call header-call-desktop">Call Now: ${PHONE}</a>
        <button class="mobile-toggle" id="mobileToggle" aria-label="Toggle menu">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>
    </header>
  `;
}

function renderFooter() {
  const base = getBasePath();
  const serviceLinks = SERVICES.map(
    (s) => `<a href="${base}services/${s.slug}.html">${s.name}</a>`
  ).join("");

  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <h3>ProXpress Plumbing Atlanta & Drain Cleaning</h3>
            <a href="${PHONE_TEL}">${PHONE}</a>
            <p>458 85th Cir #101, Atlanta, GA 30349</p>
            <p>Open 24 hours, 7 days a week</p>
            <a href="${PHONE_TEL}" class="btn btn-primary" style="margin-top:1rem;display:inline-flex;">Call Now: ${PHONE}</a>
          </div>
          <div class="footer-links">
            <h4>Quick Links</h4>
            <a href="${base}index.html">Home</a>
            <a href="${base}services.html">Services</a>
            <a href="${base}about.html">About</a>
            <a href="${base}reviews.html">Reviews</a>
            <a href="${base}contact.html">Contact</a>
          </div>
          <div class="footer-links">
            <h4>Services</h4>
            ${serviceLinks}
          </div>
        </div>
        <div class="footer-bottom">
          © 2025 ProXpress Plumbing Atlanta & Drain Cleaning. All rights reserved.
        </div>
      </div>
    </footer>
  `;
}

function initLayout(activePage) {
  const headerEl = document.getElementById("site-header");
  const footerEl = document.getElementById("site-footer");
  if (headerEl) headerEl.innerHTML = renderHeader(activePage);
  if (footerEl) footerEl.innerHTML = renderFooter();

  const toggle = document.getElementById("mobileToggle");
  const nav = document.getElementById("navLinks");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }
}

function initReviewsCarousel() {
  const track = document.getElementById("reviewsTrack");
  const prev = document.getElementById("reviewPrev");
  const next = document.getElementById("reviewNext");
  if (!track) return;

  let index = 0;
  const total = track.children.length;

  function update() {
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  if (prev) {
    prev.addEventListener("click", () => {
      index = (index - 1 + total) % total;
      update();
    });
  }

  if (next) {
    next.addEventListener("click", () => {
      index = (index + 1) % total;
      update();
    });
  }

  setInterval(() => {
    index = (index + 1) % total;
    update();
  }, 6000);
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = "Message Sent! We'll contact you soon.";
    btn.disabled = true;
    form.reset();
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
    }, 4000);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (page) initLayout(page);
  initReviewsCarousel();
  initContactForm();
});
