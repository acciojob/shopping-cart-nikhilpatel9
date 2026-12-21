const nameInput = document.getElementById("item-name-input");
const priceInput = document.getElementById("item-price-input");
const addBtn = document.getElementById("add");
const tbody = document.getElementById("ans");
const totalEl = document.getElementById("total");

let totalAmount = 0;

addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const price = Number(priceInput.value);

  // Validate: name non-empty, price is a positive finite number
  if (name === "" || priceInput.value.trim() === "" || !Number.isFinite(price) || price <= 0) {
    return;
  }

  // Build the row
  const tr = document.createElement("tr");
  const nameCell = document.createElement("td");
  const priceCell = document.createElement("td");

  nameCell.textContent = name;
  priceCell.textContent = price;

  tr.appendChild(nameCell);
  tr.appendChild(priceCell);
  tbody.appendChild(tr);

  // Update total
  totalAmount += price;
  totalEl.textContent = totalAmount;

  // Clear inputs
  nameInput.value = "";
  priceInput.value = "";
});