// Menu filtering uses explicit page checks so this shared file is safe on every page.
const menuStatus = document.getElementById("menuStatus");
const menuGrid = document.getElementById("menuGrid");
const availableOnly = document.getElementById("availableOnly");

if (menuStatus && menuGrid) {
  const menuCards = Array.from(menuGrid.querySelectorAll(".menu-card"));
  const filterButtons = [
    document.getElementById("filter-all"),
    document.getElementById("filter-hot"),
    document.getElementById("filter-cold"),
    document.getElementById("filter-sweet")
  ].filter(Boolean);
  let selectedCategory = "all";

  // Apply category and stock filters together, then announce the visible result count.
  const updateMenu = () => {
    let visibleCount = 0;

    menuCards.forEach((card) => {
      const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
      const matchesAvailability = !availableOnly || !availableOnly.checked || card.dataset.available === "true";
      const isVisible = matchesCategory && matchesAvailability;

      card.hidden = !isVisible;
      if (isVisible) {
        visibleCount += 1;
      }
    });

    const categoryLabel = selectedCategory === "all"
      ? "all categories"
      : filterButtons.find((button) => button.dataset.filter === selectedCategory).textContent;
    const availabilityLabel = availableOnly && availableOnly.checked ? " that are available" : "";
    menuStatus.textContent = `Showing ${visibleCount} ${categoryLabel} menu item${visibleCount === 1 ? "" : "s"}${availabilityLabel}.`;
  };

  // Each button has its own ID so keyboard and pointer activation share the same state.
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.filter;

      filterButtons.forEach((filterButton) => {
        const isSelected = filterButton === button;
        filterButton.classList.toggle("is-selected", isSelected);
        filterButton.setAttribute("aria-pressed", String(isSelected));
      });

      updateMenu();
    });
  });

  if (availableOnly) {
    availableOnly.addEventListener("change", updateMenu);
  }
}

// Order confirmation is local-only and appears only after native validation succeeds.
const orderForm = document.getElementById("orderForm");
const orderConfirmation = document.getElementById("orderConfirmation");
const newOrderButton = document.getElementById("newOrderButton");

if (orderForm && orderConfirmation) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const customerName = document.getElementById("customerName");
    const tableNumber = document.getElementById("tableNumber");
    const menuItem = document.getElementById("menuItem");
    const quantity = document.getElementById("quantity");
    const confirmationName = document.getElementById("confirmationName");
    const confirmationTable = document.getElementById("confirmationTable");
    const confirmationItem = document.getElementById("confirmationItem");
    const confirmationQuantity = document.getElementById("confirmationQuantity");
    const confirmationMessage = document.getElementById("confirmationMessage");
    const preparationMessage = document.getElementById("preparationMessage");

    if (
      !customerName || !tableNumber || !menuItem || !quantity ||
      !confirmationName || !confirmationTable || !confirmationItem ||
      !confirmationQuantity || !confirmationMessage || !preparationMessage
    ) {
      return;
    }

    const name = customerName.value.trim();
    const table = tableNumber.value;
    const item = menuItem.options[menuItem.selectedIndex].text;
    const amount = quantity.value;

    confirmationName.textContent = name;
    confirmationTable.textContent = table;
    confirmationItem.textContent = item;
    confirmationQuantity.textContent = amount;
    confirmationMessage.textContent = `${name}, your request for ${amount} ${item} is ready for table ${table}.`;
    preparationMessage.textContent = "Estimated preparation: about 10–15 minutes. Please share this request with a member of the cafe team.";

    orderForm.hidden = true;
    orderConfirmation.hidden = false;
    orderConfirmation.focus();
  });

  // Resetting restores the clean form state without leaving the confirmation visible.
  if (newOrderButton) {
    newOrderButton.addEventListener("click", () => {
      orderForm.reset();
      orderConfirmation.hidden = true;
      orderForm.hidden = false;
      document.getElementById("customerName").focus();
    });
  }
}
