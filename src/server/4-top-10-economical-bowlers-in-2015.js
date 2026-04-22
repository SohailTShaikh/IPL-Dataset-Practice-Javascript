
const deliveriesData = require("../data/dataInJavascriptObject/deliveries");
const matchesData = require("../data/dataInJavascriptObject/matches");

function top10EconomicalBowlerIn2015(deliveriesData, matchesData) {

    try {
        let idOfYear2015 = []
        for (let match of matchesData) {
            if (match.season === 2015) {
                idOfYear2015.push(match.id)
            }
        }

        let bowlers = {}
        let runs = 0;
        let economy = 0;
        for (let eachDelivery of deliveriesData) {
            if (idOfYear2015.includes(eachDelivery.match_id)) {

                if (!bowlers[eachDelivery.bowler]) {
                    bowlers[eachDelivery.bowler] = { totalrun: 0, over: 0 };
                }
                if (eachDelivery.ball === 1) {
                    bowlers[eachDelivery.bowler].over += 1;
                }
                bowlers[eachDelivery.bowler].totalrun += eachDelivery.total_runs;
            }
        }
        for (let bowler in bowlers) {
            bowlers[bowler].economy = ((bowlers[bowler].totalrun / bowlers[bowler].over)).toFixed(2);
            delete bowlers[bowler].totalrun;
            delete bowlers[bowler].over;
        }
        let bowlersInSortedFormat = Object.entries(bowlers)
            .sort(([, objA], [, objB]) => objA.economy - objB.economy);

        const first10Bowlers = bowlersInSortedFormat.slice(0, 10);

        const top1OBowlersWithBestEconomy = Object.fromEntries(first10Bowlers);

        return top1OBowlersWithBestEconomy;
    } catch (error) {
        console.error("Error while calculating top10EconomicalBowlerIn2015:", error)
    }
}

module.exports = top10EconomicalBowlerIn2015;