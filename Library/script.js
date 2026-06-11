/* ============================================================
   BookHaven — script.js
   Book data, rendering, reader preview + demo paywall/checkout
   ============================================================ */

// ---------- BOOK DATA (covers come from your assets folder) ----------
const books = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    rating: 4.9,
    cover: "assets/atomic.habits.avif",
    preview:
      "Tiny changes, remarkable results.\n\nOn the final day of his sophomore year, a baseball bat struck James Clear in the face. What followed was a long recovery — and a discovery: small habits, repeated daily, compound into extraordinary outcomes.\n\nIf you get 1% better each day for one year, you'll end up thirty-seven times better by the time you're done...",
  },
  {
    title: "The 48 Laws of Power",
    author: "Robert Greene",
    rating: 4.7,
    cover: "assets/book2.avif",
    preview:
      "Law 1: Never outshine the master.\n\nAlways make those above you feel comfortably superior. In your desire to please and impress them, do not go too far in displaying your talents — or you might accomplish the opposite: inspire fear and insecurity...",
  },
  {
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    rating: 4.8,
    cover: "assets/book3.avif",
    preview:
      "I had two fathers — a rich one and a poor one.\n\nOne was highly educated and intelligent. The other never finished the eighth grade. Both were successful in their careers, yet one struggled financially all his life. The difference? How they thought about money...",
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    rating: 4.8,
    cover: "assets/book4.avif",
    preview:
      "Doing well with money has little to do with how smart you are — and a lot to do with how you behave.\n\nA genius who loses control of their emotions can be a financial disaster. Ordinary folks with no financial education can be wealthy if they have a handful of behavioral skills...",
  },
  {
    title: "Make Your Bed",
    author: "Admiral William H. McRaven",
    rating: 4.6,
    cover: "assets/book5.avif",
    preview:
      "If you want to change the world, start off by making your bed.\n\nEvery morning in SEAL training, my instructors would show up and inspect my bed. It seemed ridiculous at the time. But the wisdom of this simple act has been proven to me many times over...",
  },
  {
    title: "Don't Believe Everything You Think",
    author: "Joseph Nguyen",
    rating: 4.7,
    cover: "assets/book6.avif",
    preview:
      "The root cause of our suffering is not our circumstances — it's our thinking about our circumstances.\n\nWe live in a world of thought. What if the anxiety, overthinking, and self-doubt you feel daily could dissolve the moment you understood where they actually come from?...",
  },
  {
    title: "Dare to Lead",
    author: "Brené Brown",
    rating: 4.6,
    cover: "assets/book7.avif",
    preview:
      "Courage is contagious.\n\nWhen we dare to lead, we don't pretend to have the right answers; we stay curious and ask the right questions. Leadership is not about titles or power — it's about the willingness to show up when you can't control the outcome...",
  },
  {
    title: "The 7 Habits of Highly Effective People",
    author: "Stephen R. Covey",
    rating: 4.8,
    cover: "assets/book8.avif",
    preview:
      "Habit 1: Be proactive.\n\nBetween stimulus and response there is a space. In that space lies our freedom and power to choose our response. In our response lies our growth and our happiness...",
  },
];

// ---------- STATE ----------
let isMember = false; // becomes true after demo "payment"

// ---------- RENDER BOOK GRID ----------
function renderBooks() {
  const grid = document.getElementById("bookGrid");
  grid.innerHTML = books
    .map(
      (b, i) => `
      <article class="book-card" onclick="openReader(${i})">
        <img src="${b.cover}" alt="${b.title} cover" loading="lazy" />
        <h3>${b.title}</h3>
        <p class="author">${b.author}</p>
        <div class="meta">
          <span class="rating">★ ${b.rating}</span>
          <span class="tag-free">${isMember ? "UNLOCKED" : "FREE PREVIEW"}</span>
        </div>
      </article>`
    )
    .join("");
}

// ---------- READER MODAL ----------
function openReader(index) {
  const b = books[index];
  document.getElementById("readerCover").src = b.cover;
  document.getElementById("readerTitle").textContent = b.title;
  document.getElementById("readerAuthor").textContent = "by " + b.author;
  document.getElementById("readerRating").textContent = "★ " + b.rating + " / 5";
  document.getElementById("readerText").textContent = b.preview;

  // Members see no paywall
  document.getElementById("paywall").style.display = isMember ? "none" : "block";
  document.getElementById("chapterLabel").textContent = isMember
    ? "Full book unlocked 🎉"
    : "Chapter 1 — Free Preview";

  openModal("readerModal");
}

// ---------- MODAL HELPERS ----------
function openModal(id) {
  document.getElementById(id).classList.add("open");
}
function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

// Close any modal when clicking the dark background
document.querySelectorAll(".modal-overlay").forEach((overlay) => {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.classList.remove("open");
  });
});

// ---------- NAVIGATION HELPERS ----------
function scrollToBooks() {
  document.getElementById("books").scrollIntoView({ behavior: "smooth" });
}
function openPricing() {
  document.getElementById("pricing").scrollIntoView({ behavior: "smooth" });
}

// ---------- DEMO PAYMENT ----------
function openPayment(plan, price) {
  document.getElementById("planName").textContent = plan;
  document.getElementById("planPrice").textContent = "$" + price.toFixed(2);
  openModal("paymentModal");
}

function processPayment(event) {
  event.preventDefault(); // stop the form from reloading the page
  closeModal("paymentModal");
  isMember = true;
  renderBooks(); // update badges to "UNLOCKED"
  openModal("successModal");
  return false;
}

// Auto-format card number: 4242 4242 4242 4242
document.getElementById("cardNumber").addEventListener("input", (e) => {
  e.target.value = e.target.value
    .replace(/\D/g, "")
    .replace(/(.{4})/g, "$1 ")
    .trim()
    .slice(0, 19);
});

// ---------- INIT ----------
renderBooks();
