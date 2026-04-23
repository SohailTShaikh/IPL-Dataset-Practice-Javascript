
const matchesData = require("../data/dataInJavascriptObject/matches");


function noOfMatchesPerYear(matchesData) {

    try {

        return matchesData.reduce((noOfMatchesEachYear, match) => {

            if (noOfMatchesEachYear.hasOwnProperty([match.season])) {
                noOfMatchesEachYear[match.season]++;
            }
            else {
                noOfMatchesEachYear[match.season] = 1;
            }

            return noOfMatchesEachYear;
        }, {})
    } catch (error) {
        console.error("Error while calculating matches per year:", error)
    }
}

module.exports = noOfMatchesPerYear;