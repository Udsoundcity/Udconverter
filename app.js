// Creating Variables
const apiURL = "https://v6.exchangerate-api.com/v6/1c0d29b0789bf55b2d22ddce/latest/USD"
const fromCurrency = document.getElementById("fromCurrency")
const toCurrency = document.getElementById("toCurrency")
let rates = {};

// Fetching Data

fetch(apiURL)
    .then((res) => res.json())
    .then((data) => {
        rates = data.conversion_rates;
    

    for (let currency in rates) {
        const option1 = document.createElement("option");
        const option2 = document.createElement("option");
        option1.value = option2.value = currency;
        option1.text = option2.text = currency;
        fromCurrency.appendChild(option1);
        toCurrency.appendChild(option2);
    }
});

// Main function

    function convertCurrency() {
        const from = fromCurrency.value;
        const to = toCurrency.value;
        const amount = document.getElementById("input").value;
        const result = (amount /rates[from]) * rates[to];
        document.getElementById("result").innerText = `${amount} ${from} = ${result.toFixed(2)} ${to}`;
    }
