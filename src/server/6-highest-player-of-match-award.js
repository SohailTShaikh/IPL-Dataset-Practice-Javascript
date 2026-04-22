
const matchesData = require("../data/dataInJavascriptObject/matches");

function highestPlayerOftheMatchEachYear(matchesData) {

    try {
        let listOfPlayerOfTheMatch = {};

        for (let match of matchesData) {
            if (!listOfPlayerOfTheMatch[match.season]) {
                listOfPlayerOfTheMatch[match.season] = {}
            }
            if (listOfPlayerOfTheMatch[match.season][match.player_of_match]) {
                listOfPlayerOfTheMatch[match.season][match.player_of_match]++;
            }
            else {
                listOfPlayerOfTheMatch[match.season][match.player_of_match] = 1;
            }
        }

        let listOfHighestPlayerOfTheMatch = {};

        for (let year in listOfPlayerOfTheMatch) {
            let maxCount = 0;
            let maxPlayer = "";

            for (let player in listOfPlayerOfTheMatch[year]) {
                if (listOfPlayerOfTheMatch[year][player] > maxCount) {
                    maxCount = listOfPlayerOfTheMatch[year][player];
                    maxPlayer = player;
                }
            }
            listOfHighestPlayerOfTheMatch[year] = maxPlayer;
        }

        return listOfHighestPlayerOfTheMatch;
    } catch (error) {
        console.error("Error while calculating highestPlayerOftheMatchEachYear:", error)
    }
}

module.exports = highestPlayerOftheMatchEachYear;