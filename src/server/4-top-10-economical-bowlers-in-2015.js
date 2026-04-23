
const deliveriesData = require("../data/dataInJavascriptObject/deliveries");
const matchesData = require("../data/dataInJavascriptObject/matches");

function top10EconomicalBowlerIn2015(deliveriesData, matchesData) {

    try {

        let idOfYear2015 = matchesData.filter((value) => value.season === 2015).map((value) => value.id);

        let listOfBowlers = deliveriesData.reduce((bowlers, eachDelivery) => {
            if (idOfYear2015.includes(eachDelivery.match_id)) {
                if (!bowlers[eachDelivery.bowler]) {
                    bowlers[eachDelivery.bowler] = { totalrun: 0, over: 0 };
                }
                if (eachDelivery.ball === 1) {
                    bowlers[eachDelivery.bowler].over += 1;
                }
                bowlers[eachDelivery.bowler].totalrun += eachDelivery.total_runs;
            }
            return bowlers;
        }, {});

        let calculatingEconomyOfbowlers = Object.entries(listOfBowlers).reduce((bowlersWithEconomy, curr) => {
            bowlersWithEconomy[curr[0]] = {};
            bowlersWithEconomy[curr[0]].economy = ((curr[1].totalrun / curr[1].over)).toFixed(2);
            return bowlersWithEconomy;
        }, {});

        let bowlersInSortedFormat = Object.entries(calculatingEconomyOfbowlers)
            .sort(([, objA], [, objB]) => objA.economy - objB.economy);

        const first10Bowlers = bowlersInSortedFormat.slice(0, 10);

        const top1OBowlersWithBestEconomy = Object.fromEntries(first10Bowlers);

        return top1OBowlersWithBestEconomy;

    } catch (error) {
        console.error("Error while calculating top10EconomicalBowlerIn2015:", error)
    }
}

module.exports = top10EconomicalBowlerIn2015;