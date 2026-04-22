
const matchesData = require("../data/dataInJavascriptObject/matches");


function noOfMatchesPerYear(matchesData) {

    try {
        let noOfMatchesEachYear = {};
        for (let match of matchesData) {

            if (noOfMatchesEachYear.hasOwnProperty([match.season])) {
                noOfMatchesEachYear[match.season]++;
            }
            else {
                noOfMatchesEachYear[match.season] = 1;
            }
        }
        return noOfMatchesEachYear;
    } catch (error) {
        console.error("Error while calculating matches per year:", error)
    }
}

module.exports = noOfMatchesPerYear;