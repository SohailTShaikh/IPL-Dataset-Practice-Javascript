
const deliveriesData = require("../data/dataInJavascriptObject/deliveries");
const matchesData = require("../data/dataInJavascriptObject/matches");


function strikeRateOfBatsmanPerSeason(deliveriesData, matchesData) {

  try {

    let matchSeasonMap = matchesData.reduce((acc, match) => {
      acc[match.id] = match.season;
      return acc;
    }, {});

    let batsmenTotalRunAndBall = deliveriesData.reduce((batsmanTotalRunAndBall, eachDelivery) => {
      let season = matchSeasonMap[eachDelivery.match_id];
      if (!season) {
        return acc
      }
      let batsman = eachDelivery.batsman;

      if (!batsmanTotalRunAndBall[season]) {
        batsmanTotalRunAndBall[season] = {};
      }

      if (!batsmanTotalRunAndBall[season][batsman]) {
        batsmanTotalRunAndBall[season][batsman] = { runs: 0, balls: 0 };
      }

      if (eachDelivery.wide_runs === 0) {
        batsmanTotalRunAndBall[season][batsman].balls++
      }

      batsmanTotalRunAndBall[season][batsman].runs += eachDelivery.batsman_runs;

      return batsmanTotalRunAndBall;
    }, {});

    return Object.keys(batsmenTotalRunAndBall).reduce((strikeRateOfBatsmen, season) => {
      strikeRateOfBatsmen[season] = Object.keys(batsmenTotalRunAndBall[season]).reduce((strikeRateofEachBatsman, batsman) => {
        let { runs, balls } = batsmenTotalRunAndBall[season][batsman];

        let strikeRate = balls > 0 ? (runs / balls) * 100 : 0

        strikeRateofEachBatsman[batsman] = strikeRate.toFixed(2);
        return strikeRateofEachBatsman;
      }, {});

      return strikeRateOfBatsmen;
    }, {});

  } catch (error) {
    console.error("Error while calculating strikeRateOfBatsmanPerSeason:", error)
  }
}

console.log(strikeRateOfBatsmanPerSeason(deliveriesData, matchesData))

module.exports = strikeRateOfBatsmanPerSeason;