const BASE_URL =
  "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";
  
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg")


// Loop through each dropdown
for (let select of dropdowns) {
    // Loop through the currencies in the countryList
    for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = `${currCode}`; // Option text is the currency code + name
        newOption.value = currCode; // Option value is the currency code

        // Check if the select is for "From" and the currency code is USD, if so, set the selected option
        if (select.name === "from" && currCode === "NPR") {
            newOption.selected = true; // Set the option to be selected
        }
        else if (select.name === "to" && currCode === "INR") {
            newOption.selected = true; // Set the option to be selected
        }

        select.appendChild(newOption); // Append the option to the select element
    }
    select.addEventListener("change", (evt) =>{
        updateFlag(evt.target);
    })
}

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}; 



const updateExchangeRate = async () => {
        let amount = document.querySelector(".amount input");
    let amtVal =  amount.value; 

    if(amtVal === "" || amtVal < 1){
        amtVal = 1;
        amount.value = "1";
    }

const fromCurrency = fromCurr.value.toLowerCase();
    const toCurrency = toCurr.value.toLowerCase();

    const URL = `https://latest.currency-api.pages.dev/v1/currencies/${fromCurrency}.json`;  // For example, if you're querying for "npr.json"

    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[fromCurrency][toCurrency];
    console.log(rate);

    let finalAmount = amtVal * rate;
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
}

btn.addEventListener('click', async(evt) => {
    evt.preventDefault();
    updateExchangeRate();
});

window.addEventListener('load', () => {
    updateExchangeRate();
});
