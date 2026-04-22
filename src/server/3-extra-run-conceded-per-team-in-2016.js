
const deliveriesData = require("../data/dataInJavascriptObject/deliveries");
const matchesData = require("../data/dataInJavascriptObject/matches");

function extraRunsConceded(deliveriesData, matchesData) {
    try {
        let idOfYear2016 = [];
        for (let match of matchesData) {
            if (match.season === 2016) {
                idOfYear2016.push(match.id);
            }
        }
        let extraRunsConceded = {};
        for (let eachDelivery of deliveriesData) {
            if (idOfYear2016.includes(eachDelivery.match_id)) {
                if (!extraRunsConceded[eachDelivery.bowling_team]) {
                    extraRunsConceded[eachDelivery.bowling_team] = eachDelivery.extra_runs;
                }
                else {
                    extraRunsConceded[eachDelivery.bowling_team] += eachDelivery.extra_runs
                }
            }
        }
        return extraRunsConceded;
    } catch (error) {
        console.error("Error while calculating extraRunsConceded:", error)
    }
}

module.exports = extraRunsConceded;