const BASE_URL = "https://open.er-api.com/v6/latest";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

/* Populate dropdowns */
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let option = document.createElement("option");
    option.value = currCode;
    option.innerText = currCode;

    if (select.name === "from" && currCode === "USD") option.selected = true;
    if (select.name === "to" && currCode === "INR") option.selected = true;

    select.append(option);
  }

  // change flag on dropdown change
  select.addEventListener("change", (e) => {
    updateFlag(e.target);
  });
}

/* Update flag */
const updateFlag = (element) => {
  const currCode = element.value;
  const countryCode = countryList[currCode];

  const selectContainer = element.closest(".select-container");
  const img = selectContainer.querySelector("img");

  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
};

/* Fetch and update exchange rate */
const updateExchangeRate = async () => {
  let amountInput = document.querySelector(".amount input");
  let amtVal = amountInput.value;

  if (!amtVal || amtVal < 1) {
    amtVal = 1;
    amountInput.value = "1";
  }

  // same currency
  if (fromCurr.value === toCurr.value) {
    msg.innerText = `${amtVal} ${fromCurr.value} = ${amtVal} ${toCurr.value}`;
    return;
  }

  try {
    const response = await fetch(`${BASE_URL}/${fromCurr.value}`);
    if (!response.ok) throw new Error("API error");

    const data = await response.json();
    const rate = data.rates[toCurr.value];

    msg.innerText = `${amtVal} ${fromCurr.value} = ${(amtVal * rate).toFixed(
      2
    )} ${toCurr.value}`;
  } catch (error) {
    msg.innerText = "Error fetching exchange rate";
    console.error(error);
  }
};

btn.addEventListener("click", (e) => {
  e.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", updateExchangeRate);
