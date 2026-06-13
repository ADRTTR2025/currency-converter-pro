const container = document.getElementById("container");
const inputt = document.getElementById("inputt");
const press = document.getElementById("press");

press.addEventListener("click", () => {
    if (inputt.value === "") {
        container.innerHTML = "<p style='color: red; font-weight: bold; margin: 10px 0;'>⚠️ الرجاء إدخال مبلغ أولاً</p>";
    } 
    else {
        const saudiRiyal = inputt.value;
        const usDollars = saudiRiyal / 3.75;
        const euros = saudiRiyal / 4.00;

        container.innerHTML = `
            <div class="result-box usd-box">
                <img src="https://flagcdn.com/w80/us.png" class="flag-img" alt="US Flag">
                <div class="info">
                    <p class="currency-name">دولار أمريكي</p>
                    <h3 class="amount">${usDollars.toFixed(2)} $</h3>
                </div>
            </div>
            
            <div class="result-box eur-box">
                <img src="https://flagcdn.com/w80/eu.png" class="flag-img" alt="EU Flag">
                <div class="info">
                    <p class="currency-name">يورو أوروبي</p>
                    <h3 class="amount">${euros.toFixed(2)} €</h3>
                </div>
            </div>
        `;
    }
});