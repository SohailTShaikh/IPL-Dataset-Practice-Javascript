
const deliveriesData = require("../data/dataInJavascriptObject/deliveries");
const matchesData = require("../data/dataInJavascriptObject/matches");

function extraRunsConceded(deliveriesData, matchesData) {
    try {

        let idOfYear2016 = matchesData.filter((match) => match.season === 2016).map((value) => value.id)

        return deliveriesData.reduce((extraRunsConceded, eachDelivery) => {
            if (idOfYear2016.includes(eachDelivery.match_id)) {
                if (!extraRunsConceded[eachDelivery.bowling_team]) {
                    extraRunsConceded[eachDelivery.bowling_team] = eachDelivery.extra_runs;
                }
                else {
                    extraRunsConceded[eachDelivery.bowling_team] += eachDelivery.extra_runs
                }
            }
            return extraRunsConceded;
        }, {})
    } catch (error) {
        console.error("Error while calculating extraRunsConceded:", error)
    }
}

console.log(extraRunsConceded(deliveriesData, matchesData))

module.exports = extraRunsConceded;