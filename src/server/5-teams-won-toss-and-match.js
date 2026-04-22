
const matchesData = require("../data/dataInJavascriptObject/matches");

function teamsWonTossAndMatch(matchesData) {

    try {
        let listOfTeamWonTossAndMatch = {};

        for (let match of matchesData) {
            if (match.winner === match.toss_winner) {
                if (!listOfTeamWonTossAndMatch[match.season]) {
                    listOfTeamWonTossAndMatch[match.season] = {};
                }
                if (listOfTeamWonTossAndMatch[match.season][match.winner]) {
                    listOfTeamWonTossAndMatch[match.season][match.winner]++;
                } else {
                    listOfTeamWonTossAndMatch[match.season][match.winner] = 1;
                }
            }
        }
        return listOfTeamWonTossAndMatch;
    } catch (error) {
        console.error("Error while calculating teamsWonTossAndMatch:", error)
    }
}

module.exports = teamsWonTossAndMatch;