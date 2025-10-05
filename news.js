

// news.js
const quoteArray = ["smile","smile more", "smile lesss"]

const weatherButton = document.getElementById('weatherButton');
const fashionButton = document.getElementById('fashionButton');
const sportsButton = document.getElementById('sportButton');
const quoteBox = document.getElementById('quoteBox')

weatherButton.addEventListener('click',() => {
    
    window.location.href = "weather.html";

})

fashionButton.addEventListener('click',() => {
    window.location.href = "fashion.html";
});

sportsButton.addEventListener('click', () => {
    window.location.href = "sports.html";
});     


// select random quote
// i want it to select random quotes evey 24 hours from the quote box

function getDailyQuote(){
    const today = new Date().toDateString();
    const stored = JSON.parse(localStorage.getItem('dailyQuote')) || {};

    if(stored.date ==today){
        quoteBox.textContent = stored.quote


    }else{
    const randomQuote = Math.floor(Math.random()* quoteArray.length)
     const quote = quoteArray[randomQuote]
    quoteBox.textContent = `"${quote}" `
    
    localStorage.setItem('dailyQuote', JSON.stringify({date: today, quote}))
    }
}
getDailyQuote();