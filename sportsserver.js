
//sportsserver.js

import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';

const app = express();
app.use(cors());

app.get("/football-teams", async (req, res) => {
  const search = req.query.q || "";
  const league = req.query.league || "English_Premier_League"; 

  try {
    const response = await fetch(`https://www.thesportsdb.com/api/v1/json/1/search_all_teams.php?l=${encodeURIComponent(league)}`);
    const data = await response.json();

    let teams = data.teams || [];
    if (search) {
      teams = teams.filter(team => team.strTeam.toLowerCase().includes(search.toLowerCase()));
    }

    res.json({ response: teams });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
