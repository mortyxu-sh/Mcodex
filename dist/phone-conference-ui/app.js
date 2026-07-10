const filterInput = document.querySelector("[data-filter]");
const meetingCards = Array.from(document.querySelectorAll(".meeting-card"));
const bookingForm = document.querySelector(".booking-form");
const toast = document.querySelector("[data-toast]");
const openBookingButtons = document.querySelectorAll("[data-open-booking]");
const navItems = document.querySelectorAll(".nav-item");
const segmentButtons = document.querySelectorAll(".segmented button");

function showToast() {
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

filterInput.addEventListener("input", () => {
  const query = filterInput.value.trim().toLowerCase();
  meetingCards.forEach((card) => {
    const keywords = card.dataset.keywords || "";
    card.classList.toggle("hidden-by-filter", query.length > 0 && !keywords.includes(query));
  });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  showToast();
});

openBookingButtons.forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#booking").scrollIntoView({ block: "start", behavior: "smooth" });
    const topic = document.querySelector(".booking-form input[type='text']");
    window.setTimeout(() => topic.focus(), 260);
  });
});

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((navItem) => navItem.classList.remove("active"));
    item.classList.add("active");
  });
});

segmentButtons.forEach((button) => {
  button.addEventListener("click", () => {
    segmentButtons.forEach((segmentedButton) => segmentedButton.classList.remove("active"));
    button.classList.add("active");
  });
});
