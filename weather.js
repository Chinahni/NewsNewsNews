// weather.js

const country = ["US", "UK", "CA", "AU", "IN", "FR", "DE", "JP", "CN", "BR", "ZA", "RU", "IT", "ES", "MX", "KR", "SE", "NL", "CH", "BE", "AR", "CO", "CL", "PE", "VE", "EG", "KE", "GH", "TR", "SA", "AE", "IR", "PK", "BD", "MY", "SG", "TH", "ID", "PH", "NZ", "IE", "PT", "GR", "HU", "PL", "CZ", "AT", "DK", "NO", "FI", "IS", "LU", "MT", "CY", "SI", "HR", "RO", "BG", "UA", "BY", "KZ", "UZ", "AZ", "GE", "AM","NG", "EG", "ZA", "KE", "GH", "DZ", "MA", "TN", "LY", "SD", "ET", "UG", "TZ", "ZM", "ZW", "MW", "MZ", "AO", "CM", "CI", "SN", "BF", "ML", "NE", "TD", "CF", "CG", "CD", "GA", "GQ", "ST", "CV", "BI", "RW", "DJ", "ER", "SO", "SS", "LS", "SZ", "BW", "NA", "MG", "KM", "MU", "SC", "TV", "FJ", "PG", "SB", "VU", "TO", "WS", "KI", "NR", "PW", "FM", "MH", "GU", "AS", "MP"]; 
const countryCode = [...country].sort()
const newWeatherDiv = document.getElementById('newWeatherDiv');
const weatherButtonNew = document.getElementById('weatherButtonNew');
const weatherInput = document.getElementById('cityInput');  
const countryCodeButton = document.getElementById("countryCodeButton")
const countryCodeList = document.getElementById("countryCodeList");

countryCodeButton.addEventListener('click', () => {
    countryCodeList.innerHTML = "";
    countryCode.forEach(country => {
        const li = document.createElement("li");
        li.textContent = country;
        li.style.cursor = "pointer";
        li.addEventListener("click", () => {
            if (weatherInput.value.trim() !== "") {
                weatherInput.value = weatherInput.value.split(",")[0] + "," + country;
        
            }else{
                weatherInput.value = "," + country;
            }
       })
       countryCodeList.appendChild(li);
   })
    
})
document.addEventListener("click", (event) => {
  if (!countryCodeButton.contains(event.target) && !countryCodeList.contains(event.target)) {
    countryCodeList.innerHTML = "";}
});
    

weatherButtonNew.addEventListener('click',async () => {
   
    
    const city = weatherInput.value   
    const apiKey = "678f36270f04565f559a163be191d5f2";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();
    
    

    try {
        if (data.cod === 200) {
            
            newWeatherDiv.innerHTML = `
            <h2>your weather in ${city} is</h2>
            <p>${data.main.temp}°C</p>
            <p>${data.weather[0].description}</p>
            `;
        } else{
            newWeatherDiv.innerHTML = `<p>City not found. Please try again.</p>`;
        }
    }
    catch (error) {
        newWeatherDiv.innerHTML = `<p>Error fetching weather data. Please try again later.</p>`;
    }
   
})