
const deliveriesData = require("../data/dataInJavascriptObject/deliveries");

function playerDismissedByAnotherPLayer(deliveriesData) {

    try {

        let listOfPlayerDismissedAnotherPlayer = deliveriesData.reduce((playerDismissedAnotherPlayer, eachDelivery) => {
            let batsman = eachDelivery.player_dismissed && eachDelivery.player_dismissed.trim();

            if (batsman && eachDelivery.dismissal_kind !== "run out") {
                if (!playerDismissedAnotherPlayer[eachDelivery.bowler]) {
                    playerDismissedAnotherPlayer[eachDelivery.bowler] = {};
                }

                playerDismissedAnotherPlayer[eachDelivery.bowler][batsman] =
                    (playerDismissedAnotherPlayer[eachDelivery.bowler][batsman] || 0) + 1;
            }
            return playerDismissedAnotherPlayer;
        }, {});


        let pairOfBowlerAndBatsman = Object.keys(listOfPlayerDismissedAnotherPlayer).reduce((pairOfBowlerAndBatsman, bowler) => {
            let batsmen = listOfPlayerDismissedAnotherPlayer[bowler];

            let temp = Object.keys(batsmen).map((batsman) => ({
                bowler: bowler,
                batsman: batsman,
                count: batsmen[batsman],
            }));
            return pairOfBowlerAndBatsman.concat(temp);
        }, []);

        pairOfBowlerAndBatsman.sort((a, b) => b.count - a.count);

        let top = pairOfBowlerAndBatsman[0];

        let maxTimesPlayerDismissedAnotherPlayer = {};
        maxTimesPlayerDismissedAnotherPlayer[top.bowler] = {};
        maxTimesPlayerDismissedAnotherPlayer[top.bowler][top.batsman] = top.count;

        return maxTimesPlayerDismissedAnotherPlayer;

    } catch (error) {
        console.error("Error while calculating playerDismissedByAnotherPLayer:", error)
    }
}

console.log(playerDismissedByAnotherPLayer(deliveriesData));

module.exports = playerDismissedByAnotherPLayer;