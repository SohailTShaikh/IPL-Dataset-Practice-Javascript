
const deliveriesData = require("../data/dataInJavascriptObject/deliveries");

function bowlerWithBestEconomy(deliveriesData) {

    try {
        // let bowlers = {}
        // let runs = 0;
        // let economy = 0;
        // for (let eachDelivery of deliveriesData) {
        //     if (eachDelivery.is_super_over === 1) {

        //         if (!bowlers[eachDelivery.bowler]) {
        //             bowlers[eachDelivery.bowler] = { totalrun: 0, over: 0 };
        //         }
        //         if (eachDelivery.ball === 1) {
        //             bowlers[eachDelivery.bowler].over += 1;
        //         }
        //         bowlers[eachDelivery.bowler].totalrun += eachDelivery.total_runs;
        //     }
        // }
        // for (let bowler in bowlers) {
        //     bowlers[bowler].economy = ((bowlers[bowler].totalrun / bowlers[bowler].over)).toFixed(2);
        //     delete bowlers[bowler].totalrun;
        //     delete bowlers[bowler].over;
        // }
        // const bowlersInSOrtedOrder = Object.entries(bowlers)
        //     .sort(([, objA], [, objB]) => objA.economy - objB.economy);

        // const firstBowler = bowlersInSOrtedOrder.slice(0, 1);

        // const bowlerWithBestEconomy = Object.fromEntries(firstBowler);

        // return bowlerWithBestEconomy;


        let bowlers = deliveriesData.reduce((listOfBowlers, eachDelivery) => {
            if (eachDelivery.is_super_over === 1) {
                if (!listOfBowlers[eachDelivery.bowler]) {
                    listOfBowlers[eachDelivery.bowler] = { totalrun: 0, over: 0 };
                }
                if (eachDelivery.ball === 1) {
                    listOfBowlers[eachDelivery.bowler].over += 1;
                }
                listOfBowlers[eachDelivery.bowler].totalrun += eachDelivery.total_runs;
            }
            return listOfBowlers;
        }, {});

        let bowlersWithEconomy = Object.entries(bowlers).reduce((bowlersWithEconomy, currValue) => {
            bowlersWithEconomy[currValue[0]] = {};
            bowlersWithEconomy[currValue[0]].economy = ((currValue[1].totalrun / currValue[1].over)).toFixed(2);
            return bowlersWithEconomy;
        }, {});

        const bowlersInSOrtedOrder = Object.entries(bowlersWithEconomy)
            .sort(([, objA], [, objB]) => objA.economy - objB.economy);

        const firstBowler = bowlersInSOrtedOrder.slice(0, 1);

        const bowlerWithBestEconomy = Object.fromEntries(firstBowler);

        return bowlerWithBestEconomy;

    } catch (error) {
        console.error("Error while calculating bowlerWithBestEconomy:", error)
    }
}

console.log(bowlerWithBestEconomy(deliveriesData));

module.exports = bowlerWithBestEconomy;