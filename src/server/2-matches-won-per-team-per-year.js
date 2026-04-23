
const matchesData = require("../data/dataInJavascriptObject/matches");

function matchesWonPerTeamPerYear(matchesData) {
    try {

        return matchesData.reduce((matchesWonPerTeamEveryYear, match) => {

            if (!matchesWonPerTeamEveryYear[match.winner]) {
                matchesWonPerTeamEveryYear[match.winner] = {}
            }
            if (matchesWonPerTeamEveryYear[match.winner][match.season]) {
                matchesWonPerTeamEveryYear[match.winner][match.season]++
            } else {
                matchesWonPerTeamEveryYear[match.winner][match.season] = 1;
            }

            return matchesWonPerTeamEveryYear;
        }, {})
    } catch (error) {
        console.error("Error while calculating matchesWonPerTeamPerYear:", error)
    }
}

module.exports = matchesWonPerTeamPerYear;