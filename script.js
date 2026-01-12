tailwind.config = {
  theme: {
    extend: {
      colors: {
        "brand-red": "#8B0000",
        "brand-dark": "#4A0404",
        "card-bg": "#E8C4B0",
        "card-bg-light": "#F2D5C4",
        "brand-beige": "#FFF4F2",

        brand: {
          red: "#8B0000",
          lightRed: "#FFF0F0",
          yellow: "#B45309",
          amberBg: "#D97706",
          amberGradient: "#F59E0B",
          lightYellow: "#FEF3C7",
          redAccent: "#8B0000",
          gold: "#5c3a0b",
          goldAccent: "#b45309",
          light: "#FFF5F5",
          footerBg: "#4A0D13",
          buttonBg: "#9F1218",
          buttonHover: "#B8141C",
          darkBg: "#3F0A0E",
          pink: "#FF9E9E",
        },
        keyframes: {
          marquee: {
            "0%": { transform: "translateX(0)" },
            "100%": { transform: "translateX(-50%)" },
          },
        },
        animation: {
          marquee: "marquee 40s linear infinite",
        },
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".perspective-1000": { perspective: "1000px" },
        ".transform-style-preserve-3d": { "transform-style": "preserve-3d" },
        ".backface-hidden": { "backface-visibility": "hidden" },
        ".rotate-y-180": { transform: "rotateY(180deg)" },
      });
    },
  ],
};
const currencyBtn = document.getElementById("currencyBtn");
const dropdown = document.getElementById("currencyDropdown");
const arrowIcon = document.getElementById("arrowIcon");
const searchInput = document.getElementById("searchInput");
const countryList = document.getElementById("countryList");
const listItems = countryList.getElementsByTagName("li");
const noResults = document.getElementById("noResults");
const selectedCurrencyLabel = document.getElementById("selectedCurrency");

// 1. Toggle Dropdown
currencyBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // Stop click from closing immediately
  dropdown.classList.toggle("hidden");

  // Rotate arrow
  if (dropdown.classList.contains("hidden")) {
    arrowIcon.classList.remove("rotate-180");
  } else {
    arrowIcon.classList.add("rotate-180");
    // Focus input when opened
    setTimeout(() => searchInput.focus(), 100);
  }
});

// 2. Search Functionality
searchInput.addEventListener("keyup", function () {
  const filter = searchInput.value.toLowerCase();
  let visibleCount = 0;

  for (let i = 0; i < listItems.length; i++) {
    const text = listItems[i].textContent || listItems[i].innerText;
    if (text.toLowerCase().indexOf(filter) > -1) {
      listItems[i].style.display = "";
      visibleCount++;
    } else {
      listItems[i].style.display = "none";
    }
  }

  // Show "No Results" if everything is hidden
  if (visibleCount === 0) {
    noResults.classList.remove("hidden");
  } else {
    noResults.classList.add("hidden");
  }
});

// 3. Select Currency Function
// Note: Since this is called from HTML onclick, we attach it to window to ensure scope visibility
window.selectCurrency = function (code) {
  selectedCurrencyLabel.innerText = code;
  dropdown.classList.add("hidden");
  arrowIcon.classList.remove("rotate-180");
  searchInput.value = ""; // Reset search

  // Reset list visibility
  for (let i = 0; i < listItems.length; i++) {
    listItems[i].style.display = "";
  }
};

// 4. Close Dropdown when clicking outside
document.addEventListener("click", (e) => {
  if (!dropdown.contains(e.target) && !currencyBtn.contains(e.target)) {
    dropdown.classList.add("hidden");
    arrowIcon.classList.remove("rotate-180");
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const iconOpen = document.getElementById("iconOpen");
  const iconClose = document.getElementById("iconClose");

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", () => {
      // Toggle Menu Visibility
      mobileMenu.classList.toggle("hidden");

      // Toggle Icons (Hamburger vs Cross)
      iconOpen.classList.toggle("hidden");
      iconClose.classList.toggle("hidden");

      // Prevent body scrolling when menu is open
      if (!mobileMenu.classList.contains("hidden")) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "auto";
      }
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const stickyHeader = document.getElementById("sticky-header");
  // The scroll point where the header should appear (e.g., 100px down)
  const scrollThreshold = 100;

  window.addEventListener("scroll", () => {
    if (window.scrollY > scrollThreshold) {
      stickyHeader.classList.remove("-translate-y-full");
    } else {
      stickyHeader.classList.add("-translate-y-full");
    }
  });
});

const testimonials = [
  {
    quote:
      "\"It's a simple supplement that has the best 92 ingredients in it. It's just easy and it's so good.\"",
    author: "- David Beckham", // Index 0 (Co-founder / Featured)
  },
  {
    quote:
      '"IM8 is setting a new standard in daily nutrition with its scientifically backed ingredients."',
    author: "- Men's Health", // Index 1
  },
  {
    quote:
      '"The future of health supplements is here. A complete stack for longevity."',
    author: "- TODAY Show", // Index 2
  },
  {
    quote: '"One of the most promising health tech investments of the year."',
    author: "- Fortune", // Index 3
  },
  {
    quote:
      '"How David Beckham\'s new venture is redefining the wellness industry."',
    author: "- Fast Company", // Index 4
  },
  {
    quote:
      '"Athletes are switching to IM8 for its comprehensive recovery profile."',
    author: "- Athletech News", // Index 5
  },
];

let currentIndex = 0;
const textWrapper = document.getElementById("text-wrapper");
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const logos = document.querySelectorAll(".logo-item");

function updateContent(index) {
  logos.forEach((logo) => logo.classList.remove("active"));

  if (logos[index]) {
    logos[index].classList.add("active");
  }

  textWrapper.classList.remove("opacity-100-custom");
  textWrapper.classList.add("opacity-0-custom");

  setTimeout(() => {
    quoteText.innerText = testimonials[index].quote;
    quoteAuthor.innerText = testimonials[index].author;

    textWrapper.classList.remove("opacity-0-custom");
    textWrapper.classList.add("opacity-100-custom");
  }, 500);
}

updateContent(0);

setInterval(() => {
  currentIndex = (currentIndex + 1) % testimonials.length;
  updateContent(currentIndex);
}, 4000);

logos.forEach((logo, idx) => {
  logo.addEventListener("click", () => {
    currentIndex = idx;
    updateContent(currentIndex);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");
  const speed = 2500;

  const animateCounter = (counter) => {
    const target = +counter.getAttribute("data-target");
    let startTimestamp = null;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / speed, 1);

      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      counter.innerText = Math.floor(easeProgress * target);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        counter.innerText = target;
      }
    };
    window.requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => {
    observer.observe(counter);
  });
});

function openModal(button) {
  // 1. Get data from the clicked button
  const name = button.getAttribute("data-name");
  const role = button.getAttribute("data-role");
  const bio = button.getAttribute("data-bio");
  const image = button.getAttribute("data-image");

  document.getElementById("modalName").innerText = name;
  document.getElementById("modalRole").innerText = role;
  document.getElementById("modalBio").innerHTML = bio;
  document.getElementById("modalImage").src = image;

  const modal = document.getElementById("expertModal");
  modal.classList.remove("hidden");

  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("expertModal");
  modal.classList.add("hidden");

  document.body.style.overflow = "auto";
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModal();
  }
});

// Data for the Cards (First 8 are from your image, last 4 are examples to show the "View All" feature)
const cardsData = [
  {
    title: "Multivitamin & Minerals",
    desc: "Complete spectrum of essential vitamins and minerals",
    img: "/images/card1.webp",
  },
  {
    title: "Prebiotics",
    desc: "Concentrated nutrients from vegetables and superfoods",
    img: "/images/card2.webp",
  },
  {
    title: "Probiotics",
    desc: "10 billion CFU of clinically studied strains",
    img: "/images/card3.webp",
  },
  {
    title: "Postbiotics",
    desc: "Bioactive compounds supporting gut-immune axis",
    img: "/images/card4.avif",
  },
  {
    title: "Digestive Enzymes",
    desc: "Enhances nutrient absorption",
    img: "/images/card5.webp",
  },
  {
    title: "Antioxidant Complex",
    desc: "Combats oxidative stress and supports cellular health",
    img: "/images/card6.webp",
  },
  {
    title: "Adaptogen Complex",
    desc: "Helps body manage stress and maintain balance",
    img: "/images/card7.avif",
  },
  {
    title: "Superfoods, Greens & Fruits",
    desc: "Concentrated nutrients from vegetables and superfoods",
    img: "/images/card8.avif",
  },
  // Extra cards to demonstrate functionality
  {
    title: "Hair & Nail Health",
    desc: "Biotin and keratin support for natural growth",
    img: "/images/card8.avif",
  },
  {
    title: "Cognitive Focus",
    desc: "Ingredients to sharpen mind and memory",
    img: "https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?w=500&q=80",
  },
  {
    title: "Joint Support",
    desc: "Glucosamine for flexibility and comfort",
    img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=500&q=80",
  },
  {
    title: "Energy Boost",
    desc: "Natural caffeine-free energy sustainment",
    img: "https://images.unsplash.com/photo-1494597564530-871f2b93ac55?w=500&q=80",
  },
];

const grid = document.getElementById("card-grid");
const toggleBtn = document.getElementById("toggleBtn");
let isExpanded = false;

// Function to generate HTML for a single card
function createCardHTML(card, index, isHidden) {
  const hiddenClass = isHidden ? "hidden" : "";
  return `
        <div class="group perspective-1000 w-full h-[380px] card-container ${hiddenClass}" id="card-${index}">
          <div class="card-flipper relative w-full h-full transition-transform duration-700 transform-style-preserve-3d">
            
            <div class="absolute inset-0 w-full h-full bg-white rounded-xl overflow-hidden shadow-md backface-hidden flex flex-col">
              <div class="relative h-[50%]">
                <img src="${card.img}" alt="${card.title}" class="w-full h-full object-cover">
                <button onclick="flipCard(this)" class="absolute top-3 right-3 bg-white/80 hover:bg-white text-brand-red rounded-full w-8 h-8 flex items-center justify-center transition-colors shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </button>
              </div>
              <div class="p-6 flex flex-col items-center justify-center flex-grow text-center">
                <h3 class="text-lg font-bold mb-2">${card.title}</h3>
                <p class="text-sm opacity-90">${card.desc}</p>
              </div>
            </div>

            <div class="absolute inset-0 w-full h-full bg-brand-red rounded-xl overflow-hidden shadow-md backface-hidden rotate-y-180 p-8 flex flex-col items-center justify-center text-white relative">
              <button onclick="flipCard(this)" class="absolute top-3 right-3 bg-white/20 hover:bg-white/40 text-white rounded-full w-8 h-8 flex items-center justify-center transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <h3 class="text-xl font-bold mb-4">${card.title}</h3>
              <p class="text-center text-sm leading-relaxed">
                This powerful ingredient is scientifically formulated to support your body's daily needs, ensuring optimal performance and long-term health benefits.
              </p>
            </div>

          </div>
        </div>
      `;
}

// Initialize Cards
function renderCards() {
  grid.innerHTML = cardsData
    .map((card, index) => {
      // Hide cards with index >= 8 initially
      return createCardHTML(card, index, index >= 8);
    })
    .join("");
}

// Toggle View All / Show Less
function toggleCards() {
  const allCards = document.querySelectorAll(".card-container");
  const hiddenCards = Array.from(allCards).filter((_, index) => index >= 8);

  if (!isExpanded) {
    // Show cards
    hiddenCards.forEach((card) => {
      card.classList.remove("hidden");
      card.classList.add("fade-in");
    });
    toggleBtn.innerText = "SHOW LESS";
    isExpanded = true;
  } else {
    // Hide cards
    hiddenCards.forEach((card) => {
      card.classList.add("hidden");
      card.classList.remove("fade-in");
    });
    toggleBtn.innerText = "VIEW ALL";
    isExpanded = false;

    // Optional: Scroll back to top of grid smoothly
    grid.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function flipCard(btn) {
  const flipper = btn.closest(".card-flipper");
  flipper.classList.toggle("flipped");
}

renderCards();

let currentTheme = "red";
let activeIndex = 0;

const essentialsData = [
  {
    title: "Digestive",
    fullTitle: "Digestive Support",
    subtitle: "PREBIOTICS, PROBIOTICS, POSTBIOTICS, ENZYMES",
    desc: "A complete 4-tier digestive support system featuring 10 Billion CFU of probiotics and clinically proven enzymes to optimize nutrient absorption and gut health.",
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />', // DNA Flask
  },
  {
    title: "Immune",
    fullTitle: "Immune Defense",
    subtitle: "VITAMINS C, D3, ZINC, ELDERBERRY",
    desc: "Fortifies your body’s natural defenses with a potent blend of essential vitamins and antioxidants designed to keep you resilient year-round.",
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />', // Shield
  },
  {
    title: "Cardiovascular",
    fullTitle: "Cardiovascular Health",
    subtitle: "COQ10, BEET ROOT, HAWTHORN BERRY",
    desc: "Supports healthy blood flow and heart function with nitric oxide boosters and key nutrients that maintain arterial health.",
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />', // Heart
  },
  {
    title: "Muscular",
    fullTitle: "Muscular Strength",
    subtitle: "MAGNESIUM, POTASSIUM, AMINO ACIDS",
    desc: "Aids in muscle recovery and function, reducing cramps and fatigue while supporting protein synthesis for strength.",
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />', // Muscle Fibers
  },
  {
    title: "Skeletal",
    fullTitle: "Skeletal Support",
    subtitle: "CALCIUM, VITAMIN K2, SILICA",
    desc: "Provides the essential building blocks for strong bones and joints, enhancing density and structural integrity.",
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />', // Bone
  },
  {
    title: "Integumentary",
    fullTitle: "Skin, Hair & Nails",
    subtitle: "BIOTIN, COLLAGEN BOOSTERS, VITAMIN E",
    desc: "Nourishes from within for radiant skin, strong nails, and healthy hair using clinically backed beauty nutrients.",
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />', // Layers
  },
  {
    title: "Nervous",
    fullTitle: "Nervous System",
    subtitle: "B-COMPLEX, LIONS MANE, ASHWAGANDHA",
    desc: "Enhances cognitive function, focus, and nerve health while helping the body manage stress effectively.",
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />', // Nerve/Bolt
  },
  {
    title: "Endocrine",
    fullTitle: "Hormonal Balance",
    subtitle: "MACA ROOT, SHATAVARI, ZINC",
    desc: "Supports healthy hormone production and regulation, promoting stable energy levels and overall vitality.",
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />', // Molecule
  },
  {
    title: "Urinary",
    fullTitle: "Urinary Tract",
    subtitle: "CRANBERRY EXTRACT, DANDELION ROOT",
    desc: "Promotes kidney health and urinary tract function with natural diuretics and antioxidants.",
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4v16m8-8H4" />', // Structure
  },
];

const longevityData = [
  {
    title: "Activates Cellular Cleansing",
    fullTitle: "Cellular Cleansing Support",
    subtitle: "AUTOPHAGY ACTIVATION",
    desc: "Activates the body's natural cellular cleanup process (autophagy) to remove damaged components and improve cellular efficiency.",
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />', // Scope/Target
  },
  {
    title: "Promotes Cellular Renewal",
    fullTitle: "Promotes Cellular Renewal",
    subtitle: "STEM CELL SUPPORT",
    desc: "Supports the body’s natural ability to regenerate and repair tissues by promoting healthy stem cell function.",
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />', // Recycle/Cycle
  },
  {
    title: "Slows Cellular Aging",
    fullTitle: "Slows Cellular Aging",
    subtitle: "TELOMERE HEALTH",
    desc: "Helps maintain telomere length and integrity, which is crucial for slowing down the biological aging process at the cellular level.",
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />', // Hourglass/Clock
  },
  {
    title: "Aids Youthful Aging",
    fullTitle: "Aids Youthful Aging",
    subtitle: "MITOCHONDRIAL ENERGY",
    desc: "Boosts mitochondrial function to increase cellular energy production, promoting youthful vitality and reducing fatigue.",
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />', // Spark/Star
  },
];

const btnEssentials = document.getElementById("btn-essentials");
const btnLongevity = document.getElementById("btn-longevity");
const mainBody = document.getElementById("mainBody");
const headerBadge = document.getElementById("header-badge");
const mainTitle = document.getElementById("main-title");
const mainDesc = document.getElementById("main-desc");
const essentialsGrid = document.getElementById("essentials-grid");
const longevityGrid = document.getElementById("longevity-grid");

const cardContentWrapper = document.getElementById("card-content-wrapper");
const cardTitle = document.getElementById("card-title");
const cardSubtitle = document.getElementById("card-subtitle");
const cardDesc = document.getElementById("card-desc");
const cardIndex = document.getElementById("card-index");
const cardIconWrapper = document.getElementById("card-icon-wrapper");
const cardSmallIcon = document.getElementById("card-small-icon");
const bgWatermark = document.getElementById("bg-watermark");
const checkIcon = document.getElementById("check-icon");

function setTheme(theme) {
  currentTheme = theme;
  activeIndex = 0;

  if (theme === "red") {
    mainBody.className =
      "bg-brand-lightRed bg-grid-pattern min-h-screen flex items-center justify-center p-4 transition-colors duration-500";

    btnEssentials.className =
      "rounded-full px-8 py-2.5 text-sm font-bold transition-all duration-300 bg-brand-red text-white shadow-md transform scale-105";
    btnLongevity.className =
      "rounded-full px-8 py-2.5 text-sm font-bold transition-all duration-300 text-gray-500 hover:text-gray-800 hover:bg-gray-100";

    headerBadge.textContent = "COMPREHENSIVE BODY SUPPORT";
    headerBadge.className =
      "inline-block bg-brand-red text-white text-[10px] font-bold px-5 py-1.5 rounded-full tracking-[0.15em] uppercase mb-6 theme-transition shadow-lg";
    mainTitle.textContent = "9 Major Organ Systems";
    mainTitle.className =
      "font-serif text-4xl md:text-5xl lg:text-6xl text-brand-red mb-5 theme-transition tracking-tight";
    mainDesc.textContent =
      "One serving delivers comprehensive support for your entire body, replacing multiple supplements with a single, powerful formula.";

    essentialsGrid.classList.remove("hidden");
    longevityGrid.classList.add("hidden");
    renderEssentialsGrid();
  } else {
    mainBody.className =
      "bg-brand-lightYellow bg-grid-pattern min-h-screen flex items-center justify-center p-4 transition-colors duration-500";

    btnEssentials.className =
      "rounded-full px-8 py-2.5 text-sm font-bold transition-all duration-300 text-gray-500 hover:text-gray-800 hover:bg-gray-100";
    btnLongevity.className =
      "rounded-full px-8 py-2.5 text-sm font-bold transition-all duration-300 bg-gradient-to-r from-amber-600 to-amber-500 text-white shadow-md transform scale-105";

    headerBadge.textContent = "ADVANCED CELLULAR SCIENCE";
    headerBadge.className =
      "inline-block bg-gradient-to-r from-amber-600 to-amber-500 text-white text-[10px] font-bold px-5 py-1.5 rounded-full tracking-[0.15em] uppercase mb-6 theme-transition shadow-lg";
    mainTitle.textContent = "Cellular Health Redefined";
    mainTitle.className =
      "font-serif text-4xl md:text-5xl lg:text-6xl text-brand-yellow mb-5 theme-transition tracking-tight";
    mainDesc.textContent =
      "A breakthrough formula targeting the 12 hallmarks of aging to help you live better, longer.";

    essentialsGrid.classList.add("hidden");
    longevityGrid.classList.remove("hidden");
    renderLongevityGrid();
  }

  updateCard(activeIndex);
}

function renderEssentialsGrid() {
  essentialsGrid.innerHTML = "";
  essentialsData.forEach((item, index) => {
    const btn = createGridButton(item, index, "red");
    essentialsGrid.appendChild(btn);
  });
}

function renderLongevityGrid() {
  longevityGrid.innerHTML = "";
  longevityData.forEach((item, index) => {
    const btn = createGridButton(item, index, "yellow");
    longevityGrid.appendChild(btn);
  });
}

function createGridButton(data, index, theme) {
  const isActive = index === activeIndex;
  const btn = document.createElement("button");

  let baseClasses =
    "flex flex-col items-center justify-center p-4 rounded-2xl transition-all duration-300 border h-28 lg:h-32 group relative overflow-hidden ";

  if (isActive) {
    if (theme === "red") {
      baseClasses +=
        "bg-gradient-to-br from-[#8B0000] to-[#600000] border-[#8B0000] text-white shadow-xl scale-105 z-10 ring-2 ring-red-200";
    } else {
      baseClasses +=
        "bg-gradient-to-br from-amber-500 to-amber-700 border-amber-600 text-white shadow-xl scale-105 z-10 ring-2 ring-amber-200";
    }
  } else {
    baseClasses +=
      "bg-white border-white/60 hover:shadow-lg text-gray-700 hover:-translate-y-1";
  }

  btn.className = baseClasses;
  btn.onclick = () => setActiveSystem(index);

  const svgColorClass = isActive
    ? "text-white"
    : theme === "red"
    ? "text-brand-red"
    : "text-brand-yellow";
  const iconHtml = `<svg class="w-8 h-8 mb-2 ${svgColorClass} transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">${data.icon}</svg>`;

  const textClass = isActive
    ? "text-white font-bold opacity-100"
    : "text-gray-600 font-semibold opacity-70 group-hover:opacity-100";

  btn.innerHTML = `
        <div class="flex flex-col items-center text-center relative z-10">
          <span class="text-[10px] font-bold opacity-50 mb-1 ${
            isActive ? "text-white" : ""
          }">0${index + 1}</span>
          ${iconHtml}
          <span class="text-[11px] uppercase tracking-wide leading-tight ${textClass}">${
    data.title
  }</span>
        </div>
      `;
  return btn;
}

function setActiveSystem(index) {
  activeIndex = index;
  if (currentTheme === "red") renderEssentialsGrid();
  else renderLongevityGrid();

  updateCard(index);
}

function updateCard(index) {
  // Pick data source
  const data =
    currentTheme === "red" ? essentialsData[index] : longevityData[index];

  cardContentWrapper.classList.remove("animate-fade-in-up");
  void cardContentWrapper.offsetWidth; // Trigger reflow
  cardContentWrapper.classList.add("animate-fade-in-up");

  cardIndex.innerText = `0${index + 1}`;
  cardTitle.innerText = data.fullTitle;
  cardSubtitle.innerText = data.subtitle;
  cardDesc.innerText = data.desc;

  cardSmallIcon.innerHTML = data.icon;
  bgWatermark.innerHTML = `<svg class="w-72 h-72" fill="currentColor" viewBox="0 0 24 24">${data.icon}</svg>`;

  if (currentTheme === "red") {
    cardIndex.className =
      "bg-brand-red text-white text-xs font-bold w-7 h-7 flex items-center justify-center rounded-full theme-transition shadow-md";
    cardTitle.className =
      "font-serif text-3xl md:text-4xl lg:text-5xl text-brand-red mb-4 theme-transition leading-tight";
    cardIconWrapper.className =
      "w-14 h-14 rounded-2xl flex items-center justify-center bg-brand-lightRed theme-transition shadow-inner";

    cardSmallIcon.classList.remove("text-brand-yellow");
    cardSmallIcon.classList.add("text-brand-red");

    checkIcon.classList.remove("text-brand-yellow");
    checkIcon.classList.add("text-brand-red");
  } else {
    cardIndex.className =
      "bg-gradient-to-r from-amber-600 to-amber-500 text-white text-xs font-bold w-7 h-7 flex items-center justify-center rounded-full theme-transition shadow-md";
    cardTitle.className =
      "font-serif text-3xl md:text-4xl lg:text-5xl text-brand-yellow mb-4 theme-transition leading-tight";
    cardIconWrapper.className =
      "w-14 h-14 rounded-2xl flex items-center justify-center bg-brand-lightYellow theme-transition shadow-inner";

    cardSmallIcon.classList.remove("text-brand-red");
    cardSmallIcon.classList.add("text-brand-yellow");

    checkIcon.classList.remove("text-brand-red");
    checkIcon.classList.add("text-brand-yellow");
  }
}

setTheme("red");

const svgLib = {
  capsule: `<svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>`,
  helix: `<svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>`,
  plant: `<svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>`,
  aim: `<svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4v16m8-8H4" /><circle cx="12" cy="12" r="3" stroke-width="1.5" /><circle cx="12" cy="12" r="9" stroke-width="1.5" /></svg>`,
  molecule: `<svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>`,
  block: `<svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>`,
  guard: `<svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>`,
  zap: `<svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>`,
  loop: `<svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>`,
  tick: `<svg class="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
  sparkle: `<svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>`,
};

// --- CONFIGURATION OBJECTS ---

// 1. Primary Configuration (Red)
const primaryPlanData = {
  modeId: "primary",
  headerLabel: "COMPREHENSIVE WELLNESS",
  headerTitle: "5 Pillars of Total Health",
  headerText:
    "A holistic approach to wellness, addressing every dimension of your health with precision-formulated ingredients.",
  baseTint: "#60060c",
  sectionItems: [
    {
      head: "Comprehensive Nutritional Foundation",
      sub: "Complete Vitamin & Mineral Profile",
      graphic: svgLib.capsule,
      points: [
        "All essential vitamins (A, C, D, E, K1, K2, B-complex)",
        "Full mineral spectrum (12 essential)",
        "Vitamin C: 900mg (1000% DV) - Antioxidant Support",
        "Vitamin D3: 1200 IU - From Vegan Lichen",
        "Vitamin B12: 24mcg - Bioactive Methylcobalamin",
        "Bioactive Forms: Quatrefolic® & Methylcobalamin for Superior Absorption",
      ],
    },
    {
      head: "Superior Digestive Health Support",
      sub: "4-Tier Digestive System",
      graphic: svgLib.helix,
      points: [
        "10 Billion CFU Probiotics",
        "Prebiotics to fuel healthy bacteria",
        "Postbiotics for gut lining integrity",
        "Digestive Enzymes for nutrient absorption",
        "Supports reduced bloating and improved digestion",
      ],
    },
    {
      head: "Powerful Superfood & Antioxidant Complex",
      sub: "4,100mg Raw Superfoods Blend",
      graphic: svgLib.plant,
      points: [
        "Organic Greens: Spirulina, Chlorella, Wheatgrass",
        "Antioxidant Berries: Acai, Goji, Acerola, Maqui",
        "Combats oxidative stress and free radicals",
        "Supports natural detoxification pathways",
        "Alkalizing ingredients for pH balance",
      ],
    },
    {
      head: "Specialized Health Complexes",
      sub: "Targeted Support for Performance",
      graphic: svgLib.aim,
      points: [
        "Adaptogen Complex for stress resilience",
        "Mushroom Complex (Reishi, Lion's Mane, Cordyceps)",
        "Immune Support Matrix",
        "Cardiovascular Health Blend",
        "Cognitive Clarity & Focus Ingredients",
      ],
    },
    {
      head: "Cell Rejuvenation Technology 8™",
      sub: "Proprietary Longevity Complex",
      graphic: svgLib.molecule,
      points: [
        "Advanced cellular repair mechanisms",
        "Supports healthy aging",
        "Mitochondrial energy support",
        "DNA integrity maintenance",
        "Systemic vitality boost",
      ],
    },
  ],
  footerData: [
    {
      graphic: svgLib.capsule,
      lbl: "Superior Ingredient Forms",
      info: "Bioactive Vitamins & Organic Minerals for maximum absorption.",
    },
    {
      graphic: svgLib.tick,
      lbl: "Clean Formulation",
      info: "No Stevia (Uses Reb M), Allergen-Free, Non-GMO, Vegan-Friendly.",
    },
    {
      graphic: svgLib.sparkle,
      lbl: "Branded Ingredients",
      info: "Quatrefolic®, VegD3®, FloraSMART®, AstaPure®.",
    },
  ],
};

// 2. Advanced Configuration (Gold)
const advancedPlanData = {
  modeId: "advanced",
  headerLabel: "ADVANCED LONGEVITY SCIENCE",
  headerTitle: "5 Pillars of Longevity",
  headerText:
    "Cutting-edge science meets ancient wisdom to optimize your healthspan and support graceful aging.",
  baseTint: "#3f2208",
  sectionItems: [
    {
      head: "Cellular Foundation Builder",
      sub: "Essential Amino Acid Support (5G)",
      graphic: svgLib.block,
      points: [
        "Provides therapeutic dosages of two critical longevity amino acids",
        "Supports cellular protection and longevity pathways",
        "Naturally declines with age",
        "L-Glycine 3,000mg",
        "Taurine 2,000mg",
      ],
    },
    {
      head: "Cellular Protection Activator",
      sub: "Senolytic Complex",
      graphic: svgLib.guard,
      points: [
        "Targets senescent (zombie) cells",
        "Promotes tissue rejuvenation",
        "Supports healthy inflammatory response",
        "Fisetin & Quercetin Phytosome",
        "Supports clearing of aged cells",
      ],
    },
    {
      head: "NMN NAD+ Energy Booster",
      sub: "Mitochondrial Support",
      graphic: svgLib.zap,
      points: [
        "Precursors for NAD+ production",
        "Enhances mitochondrial efficiency",
        "Boosts cellular energy levels",
        "Supports DNA repair mechanisms",
        "Nicotinamide Mononucleotide (NMN)",
      ],
    },
    {
      head: "Metabolic AMPK/SIRT1 Activator",
      sub: "Metabolic Switch",
      graphic: svgLib.loop,
      points: [
        "Activates metabolic master switches",
        "Mimics benefits of caloric restriction",
        "Supports healthy glucose metabolism",
        "Berberine Phytosome",
        "Resveratrol & Pterostilbene",
      ],
    },
    {
      head: "Cellular Renewal Activator",
      sub: "Autophagy Support",
      graphic: svgLib.molecule,
      points: [
        "Induces autophagy (cellular cleanup)",
        "Recycles damaged cell components",
        "Spermidine rich Wheat Germ Extract",
        "Promotes proteostasis",
        "Supports cellular longevity",
      ],
    },
  ],
  footerData: [
    {
      graphic: svgLib.capsule,
      lbl: "Therapeutic Dosing",
      info: "Clinically relevant doses of key longevity ingredients like NMN and Spermidine.",
    },
    {
      graphic: svgLib.molecule,
      lbl: "Synergistic Formulation",
      info: "Ingredients selected to work together to amplify cellular repair and renewal.",
    },
    {
      graphic: svgLib.guard,
      lbl: "Premium Purity",
      info: "Rigorous testing for purity and potency, free from fillers and artificial additives.",
    },
  ],
};

// --- SYSTEM STATE ---
let activeMode = "primary";
let currentSelectionIdx = 0;

// --- DOM REFERENCES ---
const pageRoot = document.documentElement;
const ctrlPrimary = document.getElementById("ctrl-primary");
const ctrlAdvanced = document.getElementById("ctrl-advanced");

// Header
const heroBadge = document.getElementById("hero-badge");
const heroTitle = document.getElementById("hero-title");
const heroDesc = document.getElementById("hero-desc");

// Grid Areas
const navStackWrapper = document.getElementById("nav-stack-wrapper");
const footerWidgetArea = document.getElementById("footer-widget-area");

// Feature Panel
const infoPanelContainer = document.getElementById("info-panel-container");
const bgNumeral = document.getElementById("bg-numeral");
const featureIconHolder = document.getElementById("feature-icon-holder");
const featureTag = document.getElementById("feature-tag");
const featureHeadline = document.getElementById("feature-headline");
const featureSubhead = document.getElementById("feature-subhead");
const listItemsWrapper = document.getElementById("list-items-wrapper");
const featureBody = document.getElementById("feature-body");

// --- CORE LOGIC ---

function modifyInterface(mode) {
  activeMode = mode;
  currentSelectionIdx = 0;

  const config = mode === "primary" ? primaryPlanData : advancedPlanData;

  // 1. Update Global Color Vars
  pageRoot.style.setProperty("--bg-base", config.baseTint);

  if (mode === "primary") {
    // Primary Styles
    ctrlPrimary.className =
      "rounded-full px-8 py-3 text-sm font-bold transition-all duration-300 bg-brand-redAccent text-white shadow-md transform scale-105 z-10";
    ctrlAdvanced.className =
      "rounded-full px-8 py-3 text-sm font-bold transition-all duration-300 text-gray-500 hover:text-gray-800 hover:bg-gray-100";

    infoPanelContainer.className =
      "bg-[#FFF5F5] rounded-[40px] p-8 md:p-12 lg:p-16 h-full shadow-2xl relative overflow-hidden text-gray-800 transition-colors duration-500";
    featureIconHolder.className =
      "w-20 h-20 rounded-3xl bg-[#FFE4E6] flex items-center justify-center text-brand-redAccent text-3xl shadow-inner transition-colors duration-500";
    featureTag.className =
      "bg-brand-redAccent text-white text-[10px] font-bold px-4 py-1.5 rounded-full tracking-widest uppercase shadow-md transition-colors duration-500";
    featureHeadline.className =
      "font-serif text-3xl md:text-4xl text-brand-redAccent mb-4 leading-tight transition-colors duration-500";
    heroBadge.className =
      "inline-block bg-brand-redAccent text-white text-[11px] font-bold px-6 py-2 rounded-full tracking-[0.2em] uppercase mb-6 shadow-lg border border-white/10 transition-colors duration-500";
  } else {
    // Advanced Styles
    ctrlPrimary.className =
      "rounded-full px-8 py-3 text-sm font-bold transition-all duration-300 text-gray-500 hover:text-gray-800 hover:bg-gray-100";
    ctrlAdvanced.className =
      "rounded-full px-8 py-3 text-sm font-bold transition-all duration-300 bg-gradient-to-r from-yellow-600 to-yellow-500 text-white shadow-md transform scale-105 z-10";

    infoPanelContainer.className =
      "bg-[#FFF8F0] rounded-[40px] p-8 md:p-12 lg:p-16 h-full shadow-2xl relative overflow-hidden text-gray-800 transition-colors duration-500";
    featureIconHolder.className =
      "w-20 h-20 rounded-3xl bg-[#FEF3C7] flex items-center justify-center text-yellow-700 text-3xl shadow-inner transition-colors duration-500";
    featureTag.className =
      "bg-yellow-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full tracking-widest uppercase shadow-md transition-colors duration-500";
    featureHeadline.className =
      "font-serif text-3xl md:text-4xl text-[#4a2c0f] mb-4 leading-tight transition-colors duration-500";
    heroBadge.className =
      "inline-block bg-yellow-600 text-white text-[11px] font-bold px-6 py-2 rounded-full tracking-[0.2em] uppercase mb-6 shadow-lg border border-white/10 transition-colors duration-500";
  }

  // 2. Refresh Texts
  heroBadge.innerText = config.headerLabel;
  heroTitle.innerText = config.headerTitle;
  heroDesc.innerText = config.headerText;

  // 3. Build Components
  constructSideMenu(config);
  populateFooterGrid(config);

  // 4. Update Main View
  refreshContentPanel(0);
}

function constructSideMenu(config) {
  navStackWrapper.innerHTML = "";

  config.sectionItems.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.onclick = () => refreshContentPanel(idx);
    btn.id = `menu-item-${idx}`;

    btn.innerHTML = `
          <div id="menu-icon-${idx}" class="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 transition-colors duration-300">
            ${item.graphic}
          </div>
          <div>
            <h3 class="font-bold text-sm md:text-base leading-tight mb-1 group-hover:opacity-100 transition-opacity">
              ${item.head}
            </h3>
            <p class="text-[10px] opacity-70 uppercase tracking-wider font-semibold">
              ${item.sub}
            </p>
          </div>
          <svg class="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        `;

    navStackWrapper.appendChild(btn);
  });
}

function refreshContentPanel(idx) {
  currentSelectionIdx = idx;
  const config = activeMode === "primary" ? primaryPlanData : advancedPlanData;
  const selection = config.sectionItems[idx];

  // Styling Loop for Menu Items
  config.sectionItems.forEach((_, i) => {
    const btn = document.getElementById(`menu-item-${i}`);
    const iconContainer = document.getElementById(`menu-icon-${i}`);

    if (i === idx) {
      // Highlight Active
      if (activeMode === "primary") {
        btn.className =
          "w-full text-left p-6 rounded-2xl flex items-center gap-4 transition-all duration-300 border border-white/10 bg-gradient-to-r from-[#3f0000] to-[#5c0000] text-white shadow-xl scale-105 z-10";
        iconContainer.className =
          "w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 bg-white/10 text-white";
      } else {
        btn.className =
          "w-full text-left p-6 rounded-2xl flex items-center gap-4 transition-all duration-300 border border-white/10 bg-gradient-to-r from-[#4a2c0f] to-[#7c430e] text-white shadow-xl scale-105 z-10";
        iconContainer.className =
          "w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 bg-white/10 text-white";
      }
    } else {
      // Dim Inactive
      btn.className =
        "w-full text-left p-5 rounded-2xl flex items-center gap-4 transition-all duration-300 border border-transparent bg-white/80 backdrop-blur-sm text-gray-800 hover:bg-white shadow-sm hover:translate-x-2";
      iconContainer.className =
        "w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 bg-gray-100 text-gray-600";
    }
  });

  // Animate Refresh
  featureBody.classList.remove("fade-in");
  void featureBody.offsetWidth; // Force Reflow
  featureBody.classList.add("fade-in");

  // Inject Data
  bgNumeral.innerText = `0${idx + 1}`;
  featureIconHolder.innerHTML = selection.graphic;
  featureHeadline.innerText = selection.head;
  featureSubhead.innerText = selection.sub;

  listItemsWrapper.innerHTML = "";
  selection.points.forEach((point) => {
    const row = document.createElement("div");
    row.className = "flex items-start gap-3 mb-3";
    const iconTint =
      activeMode === "primary" ? "text-brand-redAccent" : "text-yellow-700";
    row.innerHTML = `
          <svg class="w-5 h-5 ${iconTint} mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span class="text-sm md:text-[15px] font-medium text-gray-700 leading-relaxed">${point}</span>
        `;
    listItemsWrapper.appendChild(row);
  });
}

function populateFooterGrid(config) {
  footerWidgetArea.innerHTML = "";
  config.footerData.forEach((widget) => {
    const div = document.createElement("div");
    div.className =
      "bg-white rounded-[24px] p-6 shadow-lg flex flex-col items-center text-center transition-transform hover:-translate-y-1 duration-300";

    const tint =
      activeMode === "primary" ? "text-brand-redAccent" : "text-yellow-600";
    const bg = activeMode === "primary" ? "bg-red-50" : "bg-yellow-50";
    const headColor =
      activeMode === "primary" ? "text-brand-redAccent" : "text-[#4a2c0f]";

    div.innerHTML = `
          <div class="w-14 h-14 rounded-2xl ${bg} ${tint} flex items-center justify-center mb-4 text-2xl">
            ${widget.graphic}
          </div>
          <h4 class="font-bold text-gray-900 mb-2 ${headColor}">${widget.lbl}</h4>
          <p class="text-xs text-gray-500 leading-relaxed max-w-[80%]">${widget.info}</p>
        `;
    footerWidgetArea.appendChild(div);
  });
}

// Init App
modifyInterface("primary");
const content = document.getElementById("more-rows");

seeMoreBtn.addEventListener("click", () => {
  content.classList.toggle("open");
  if (content.classList.contains("open")) {
    seeMoreBtn.textContent = "See Less";
  } else {
    seeMoreBtn.textContent = "See More";
  }
});

function togglePlay(videoId, btnId) {
  const video = document.getElementById(videoId);
  const btn = document.getElementById(btnId);

  if (video.paused) {
    video.play();
    btn.style.opacity = "0"; // Hide button
    btn.style.pointerEvents = "none"; // Prevent clicking hidden button
  } else {
    video.pause();
    btn.style.opacity = "1"; // Show button
    btn.style.pointerEvents = "auto";
  }
}
function toggleFaq(button) {
  button.classList.toggle("active");

  const answer = button.nextElementSibling;

  if (answer.classList.contains("open")) {
    answer.classList.remove("open");
  } else {
    answer.classList.add("open");
  }
}
