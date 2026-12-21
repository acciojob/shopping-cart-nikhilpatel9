const inpt = document.getElementById("item-name-input");
const pri = document.getElementById("item-price-input");

const tot = document.getElementById("total");

let totalAmount = 0;

document.getElementById("add").addEventListener("click", () => {
  const ans = document.getElementById("ans");
const inptN = document.createElement("td");
const priN = document.createElement("td");
const trd = document.createElement("tr");
  if (inpt.value.trim() === "" || pri.value.trim() === "") return;

  inptN.textContent = inpt.value;
  priN.textContent = pri.value;
  trd.appendChild(inptN);
  trd.appendChild(priN);
	ans.appendChild(trd);
  totalAmount += Number(pri.value);
  tot.textContent = totalAmount;
	inpt.value="";
	pri.value="";
  
});
