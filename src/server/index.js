
const matches = require("../data/dataInJsonFormat/matches.json");
const deliveries = require("../data/dataInJsonFormat/deliveries.json");

const matchesPerYear = require("./1-matches-per-year");
const matchesWon = require("./2-matches-won-per-team-per-year");
const extraRunsConcededByTeams = require("./3-extra-run-conceded-per-team-in-2016");
const top10BowlersWithBestEconomy = require("./4-top-10-economical-bowlers-in-2015");
const listOfTeamWonTossAndMatch = require("./5-teams-won-toss-and-match");
const highestPlayerOfTheMatch = require("./6-highest-player-of-match-award");
const strikeRateOfBatsmanPerSeason = require("./7-strike-rate-of-batsman-each-season.js");
const playerDismissedByAnotherPLayer = require("./8-player-dismissed-by-another-player");
const bowlerWithBestEconomyInSuperOver = require("./9-bowler-with-best-economy-in-super-over");


const fs = require("fs");
const path = require("path");

function writeJSON(name, data) {
  fs.writeFileSync(
    path.join(__dirname, "../public/output", name),
    JSON.stringify(data, null, 2)
  );
}

// writeJSON("matchesPerYear.json", matchesPerYear(matches));
// writeJSON("matchesWonPerTeam.json", matchesWon(matches));
writeJSON("extraRunsConcededByTeams.json", extraRunsConcededByTeams(deliveries,matches));
//writeJSON("top10BowlersWithBestEconomy.json", top10BowlersWithBestEconomy(deliveries,matches));
//writeJSON("listOfTeamWonTossAndMatch.json", listOfTeamWonTossAndMatch(matches));
//writeJSON("highestPlayerOfTheMatch.json", highestPlayerOfTheMatch(matches));
// writeJSON("strikeRateOfBatsmanPerSeason.json", strikeRateOfBatsmanPerSeason(deliveries,matches));
//writeJSON("playerDismissedByAnotherPLayer.json", playerDismissedByAnotherPLayer(deliveries));
//writeJSON("bowlerWithBestEconomyInSuperOver.json", bowlerWithBestEconomyInSuperOver(deliveries));


// call others similarly...