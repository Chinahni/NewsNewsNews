
//sports.js

const teamArray = ["Arsenal", "Aston Villa", "Bournemouth", "Brentford", "Brighton & Hove Albion", "Chelsea", "Crystal Palace", "Everton", "Fulham", "Leeds United", "Leicester City", "Liverpool", "Manchester City", "Manchester United", "Newcastle United", "Nottingham Forest", "Southampton", "Tottenham Hotspur", "West Ham United", "Wolverhampton Wanderers","Barcelona","Real Madrid","Atletico Madrid","Sevilla","Valencia","Villarreal","Real Sociedad","Athletic Bilbao","Real Betis","Celta Vigo","Espanyol","Rayo Vallecano","Osasuna","Mallorca","Girona","Almeria","Getafe","Cadiz","Elche","Granada","Levante","Alaves","Real Valladolid","Real Zaragoza","Deportivo La Coruna","Sporting Gijon","Malaga","Celta Vigo","Espanyol","Rayo Vallecano","Osasuna","Mallorca","Girona","Almeria","Getafe","Cadiz","Elche","Granada","Levante","Alaves","Real Valladolid","Real Zaragoza","Deportivo La Coruna","Sporting Gijon","Malaga","Bayern Munich","Borussia Dortmund","RB Leipzig","Bayer Leverkusen","VfL Wolfsburg","Eintracht Frankfurt","Union Berlin","SC Freiburg","1. FC Köln","Mainz 05","TSG Hoffenheim","Hertha BSC","FC Augsburg","Werder Bremen","Schalke 04","Hamburger SV","Stuttgart","Nurnberg","Hannover 96","Darmstadt 98","Bochum", "Fortuna Dusseldorf", "Arminia Bielefeld", "Greuther Furth", "Holstein Kiel", "Karlsruher SC", "Heidenheim", "Sandhausen", "Paderborn", "Ingolstadt", "Wurzburger Kickers", "Erzgebirge Aue", "Jahn Regensburg", "SV Darmstadt 98", "VfL Osnabruck", "FC St. Pauli", "1. FC Heidenheim", "Hansa Rostock", "Eintracht Braunschweig", "SV Sandhausen", "1. FC Kaiserslautern", "SpVgg Greuther Furth", "1. FC Magdeburg", "Rot-Weiss Essen", "Viktoria Koln", "MSV Duisburg", "KFC Uerdingen 05", "Wuppertaler SV", "Chemnitzer FC", "Hallescher FC", "Carl Zeiss Jena", "Preussen Munster", "SV Meppen", "1. FC Saarbrucken","boston celtics","brooklyn nets","new york knicks","philadelphia 76ers","toronto raptors","chicago bulls","cleveland cavaliers","detroit pistons","indiana pacers","milwaukee bucks","atlanta hawks","charlotte hornets","miami heat","orlando magic","washington wizards","denver nuggets","minnesota timberwolves","oklahoma city thunder","portland trail blazers","utah jazz","golden state warriors","los angeles clippers","los angeles lakers","phoenix suns","sacramento kings"];
const teamName = [...teamArray].sort()
const getSportsButton = document.getElementById('getSportsButton');
const sportInput = document.getElementById('sportInput');
const teamButton = document.getElementById("sportsButton")
const teamList = document.getElementById("teamList");
const teamDiv = document.getElementById('teamDiv');

teamButton.addEventListener('click', () => {
    teamList.innerHTML = "";
    teamName.forEach(team => {
        const li = document.createElement("li");
        li.textContent = team;
        li.style.cursor = "pointer";
        li.addEventListener("click", () => {
            sportInput.value = team;
        })
        teamList.appendChild(li); 
    })  
})

document.addEventListener("click", (event) => {
  if (!teamButton.contains(event.target) && !teamList.contains(event.target)) {
    teamList.innerHTML = "";
  }
});

getSportsButton.addEventListener('click',async () => {
    const sportsValue = sportInput.value   
    console.log("Button clicked! Brand value:", sportsValue);     
   
    
    
    try {

        const response = await fetch(`http://localhost:5000/football-teams?q=${encodeURIComponent(sportsValue)}`);
        const data = await response.json();
        console.log(data);
    

        if (data.response && data.response.length > 0) {
            // const article = data.articles[0];
            teamDiv.innerHTML =`
            <h2>Your top Sports News are</h2>
            `
            data.response.slice(0, 6).forEach(item => {
             teamDiv.innerHTML += `
                <h3>${item.strTeam}</h3>
                ${item.strTeamBadge ? `<img src="${item.strTeamBadge}" alt="Team Badge" style="max-width: 300px;">` : ""}
                <p>${item.strDescriptionEN || ""}</p>
                <a href="${item.strWebsite ? (item.strWebsite.startsWith('http') ? item.strWebsite : 'https://' + item.strWebsite) : '#'}" target="_blank">Visit Website</a>
             `;  
          });
        
        } else{
            teamDiv.innerHTML = `<p>Team not found. Please try again.</p>`;
        }
    }
    catch (error) {
        teamDiv.innerHTML = `<p>Error fetching Team data. Please try again later.</p>`;
    }
})