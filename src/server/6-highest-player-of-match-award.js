
const matchesData = require("../data/dataInJavascriptObject/matches");

function highestPlayerOftheMatchEachYear(matchesData) {

    try {

        let listOfPlayerOfTheMatch = matchesData.reduce((listOfPlayerOfTheMatch, match) => {
            if (!listOfPlayerOfTheMatch[match.season]) {
                listOfPlayerOfTheMatch[match.season] = {}
            }
            if (listOfPlayerOfTheMatch[match.season][match.player_of_match]) {
                listOfPlayerOfTheMatch[match.season][match.player_of_match]++;
            } else {
                listOfPlayerOfTheMatch[match.season][match.player_of_match] = 1;
            }

            return listOfPlayerOfTheMatch;
        }, {});


        return Object.entries(listOfPlayerOfTheMatch).reduce((highestPlayerOftheMatch, [player, value]) => {
            let val = Object.entries(value).sort((a, b) => {
                return b[1] - a[1];
            });

            if (!highestPlayerOftheMatch[player]) {
                highestPlayerOftheMatch[player] = {}
            }
            highestPlayerOftheMatch[player] = val[0][0];

            return highestPlayerOftheMatch;

        }, {});

    } catch (error) {
        console.error("Error while calculating highestPlayerOftheMatchEachYear:", error)
    }
}

console.log(highestPlayerOftheMatchEachYear(matchesData));

module.exports = highestPlayerOftheMatchEachYear;