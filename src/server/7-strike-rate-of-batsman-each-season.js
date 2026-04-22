
const deliveriesData = require("../data/dataInJavascriptObject/deliveries");
const matchesData = require("../data/dataInJavascriptObject/matches");


function strikeRateOfBatsmanPerSeason(deliveriesData, matchesData) {

  try {
    let matchSeasonMap = {};
    for (let index = 0; index < matchesData.length; index++) {
      matchSeasonMap[matchesData[index].id] = matchesData[index].season;
    }

    let stats = {};

    for (let index = 0; index < deliveriesData.length; index++) {
      let eachDelivery = deliveriesData[index];
      let season = matchSeasonMap[eachDelivery.match_id];

      if (!season) {
        continue;
      }

      let batsman = eachDelivery.batsman;

      if (!stats[season]) {
        stats[season] = {};
      }

      if (!stats[season][batsman]) {
        stats[season][batsman] = {
          runs: 0,
          balls: 0
        };
      }

      if (eachDelivery.wide_runs === 0) {
        stats[season][batsman].balls++;
      }

      stats[season][batsman].runs += eachDelivery.batsman_runs;
    }

    let result = {};

    for (let season in stats) {
      result[season] = {};

      for (let batsman in stats[season]) {
        let runs = stats[season][batsman].runs;
        let balls = stats[season][batsman].balls;

        let strikeRate = 0;
        if (balls > 0) {
          strikeRate = (runs / balls) * 100;
        }

        result[season][batsman] = strikeRate.toFixed(2);
      }
    }
    return result;
  } catch (error) {
    console.error("Error while calculating strikeRateOfBatsmanPerSeason:", error)
  }
}

module.exports = strikeRateOfBatsmanPerSeason;