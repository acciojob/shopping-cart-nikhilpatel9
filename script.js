const inpt = document.getElementById("item-name-input");
const pri = document.getElementById("item-price-input");
const inptN = document.getElementById("item");
const priN = document.getElementById("price");
const tot = document.getElementById("total");

let totalAmount = 0;

document.getElementById("add").addEventListener("click", () => {
  
  if (inpt.value.trim() === "" || pri.value.trim() === "") return;

  inptN.textContent = inpt.value;
  priN.textContent = pri.value;

  totalAmount += Number(pri.value);
  tot.textContent = totalAmount;

  inpt.style.display = "none";
  pri.style.display = "none";
});
