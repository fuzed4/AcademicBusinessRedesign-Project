/*
 * Product page interactions
 * -------------------------
 * This page is a proof of concept, so product information stays in the HTML.
 * The data-* attributes on each .product-card act like simple database fields:
 * data-price, data-rating, data-franchise, data-type, and data-stock.
 */

const cards = [...document.querySelectorAll(".product-card")];
const productGrid = document.querySelector("#product-grid");
const filterControls = [
  ...document.querySelectorAll('input[name="franchise"], input[name="type"]'),
];
const searchInput = document.querySelector("#product-search");
const resultsCount = document.querySelector("#results-count");
const noResultsMessage = document.querySelector("#no-results");

/** Show only products that match the current search and filter choices. */
function applyFilters() {
  const selectedFranchises = filterControls
    .filter((control) => control.name === "franchise" && control.checked)
    .map((control) => control.value);
  const selectedTypes = filterControls
    .filter((control) => control.name === "type" && control.checked)
    .map((control) => control.value);
  const minimumPrice = Number(document.querySelector("#min-price").value) || 0;
  const maximumPriceInput = document.querySelector("#max-price").value;
  const maximumPrice = maximumPriceInput ? Number(maximumPriceInput) : Infinity;
  const inStockOnly = document.querySelector("#stock-only").checked;
  const searchTerm = searchInput.value.toLowerCase().trim();

  let visibleProductCount = 0;

  cards.forEach((card) => {
    const matchesFilters =
      (!selectedFranchises.length ||
        selectedFranchises.includes(card.dataset.franchise)) &&
      (!selectedTypes.length || selectedTypes.includes(card.dataset.type)) &&
      Number(card.dataset.price) >= minimumPrice &&
      Number(card.dataset.price) <= maximumPrice &&
      (!inStockOnly || card.dataset.stock === "true") &&
      card.dataset.name.includes(searchTerm);

    card.hidden = !matchesFilters;
    if (matchesFilters) visibleProductCount += 1;
  });

  resultsCount.textContent = `Showing ${visibleProductCount} product${
    visibleProductCount === 1 ? "" : "s"
  }`;
  noResultsMessage.hidden = visibleProductCount !== 0;
}

/** Restore every filter to its default state. */
function clearFilters() {
  filterControls.forEach((control) => (control.checked = false));
  document.querySelector("#stock-only").checked = false;
  document.querySelector("#min-price").value = "";
  document.querySelector("#max-price").value = "";
  searchInput.value = "";
  applyFilters();
}

/** Sort the existing cards; this does not require a database. */
function sortProducts(event) {
  const sortChoice = event.target.value;
  const sortedCards = [...cards].sort((firstCard, secondCard) => {
    if (sortChoice === "price-low") {
      return firstCard.dataset.price - secondCard.dataset.price;
    }
    if (sortChoice === "price-high") {
      return secondCard.dataset.price - firstCard.dataset.price;
    }
    if (sortChoice === "rating") {
      return secondCard.dataset.rating - firstCard.dataset.rating;
    }
    return 0;
  });

  sortedCards.forEach((card) => productGrid.appendChild(card));
}

filterControls.forEach((control) =>
  control.addEventListener("change", applyFilters),
);
[
  searchInput,
  document.querySelector("#min-price"),
  document.querySelector("#max-price"),
  document.querySelector("#stock-only"),
].forEach((control) => control.addEventListener("input", applyFilters));
document
  .querySelector("#clear-filters")
  .addEventListener("click", clearFilters);
document
  .querySelector("#sort-products")
  .addEventListener("change", sortProducts);


// ---- Open the page with a game already filtered ----
// When someone clicks a game tile on the homepage, the link looks like
// products.html?franchise=pokemon. This reads the "pokemon" part,
// checks the matching Franchise checkbox, and runs the filters.

const linkSettings = new URLSearchParams(window.location.search);
const linkedFranchise = linkSettings.get("franchise");   // e.g. "pokemon", or null if there isn't one

if (linkedFranchise) {
  // Find the franchise checkbox whose value matches the link
  const matchingCheckbox = filterControls.find(function (control) {
    return control.name === "franchise" && control.value === linkedFranchise;
  });

  // Only do something if that checkbox exists on the page
  if (matchingCheckbox) {
    matchingCheckbox.checked = true;
    applyFilters();
  }
}
applyFilters();   // count the products when the page first loads