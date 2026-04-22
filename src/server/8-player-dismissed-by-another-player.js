
const deliveriesData = require("../data/dataInJavascriptObject/deliveries");

function playerDismissedByAnotherPLayer(deliveriesData) {

    try {
        let listOfPlayerDismissedAnotherPlayer = {};

        for (let eachDelivery of deliveriesData) {
            let playerDismissed = eachDelivery.player_dismissed;
            let dismissalKind = eachDelivery.dismissal_kind;
            let bowler = eachDelivery.bowler;
            playerDismissed = playerDismissed.trim();
            if (playerDismissed && dismissalKind !== "run out") {

                if (!listOfPlayerDismissedAnotherPlayer[bowler]) {
                    listOfPlayerDismissedAnotherPlayer[bowler] = {};
                }
                if (listOfPlayerDismissedAnotherPlayer[bowler][playerDismissed]) {
                    listOfPlayerDismissedAnotherPlayer[bowler][playerDismissed]++
                }
                else {
                    listOfPlayerDismissedAnotherPlayer[bowler][playerDismissed] = 1;
                }
            }
        }
        let convertlistToArray = [];

        for (let bowler in listOfPlayerDismissedAnotherPlayer) {
            for (let batsman in listOfPlayerDismissedAnotherPlayer[bowler]) {
                convertlistToArray.push({
                    bowler: bowler,
                    batsman: batsman,
                    count: listOfPlayerDismissedAnotherPlayer[bowler][batsman]
                });
            }
        }

        for (let i = 0; i < convertlistToArray.length; i++) {
            for (let j = 0; j < convertlistToArray.length - i - 1; j++) {
                if (convertlistToArray[j].count < convertlistToArray[j + 1].count) {
                    let temp = convertlistToArray[j];
                    convertlistToArray[j] = convertlistToArray[j + 1];
                    convertlistToArray[j + 1] = temp;
                }
            }
        }
        let top = convertlistToArray[0];

        let maxTimesPlayerDismissedAnotherPlayer = {};
        maxTimesPlayerDismissedAnotherPlayer[top.bowler] = {};
        maxTimesPlayerDismissedAnotherPlayer[top.bowler][top.batsman] = top.count;

        return maxTimesPlayerDismissedAnotherPlayer;
    } catch (error) {
        console.error("Error while calculating playerDismissedByAnotherPLayer:", error)
    }
}

module.exports = playerDismissedByAnotherPLayer;