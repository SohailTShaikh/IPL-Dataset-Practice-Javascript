const fs = require("fs");
const path = require("path");

const DATA_DIR = __dirname;

function generateJsWithRawData(jsonFileName, variableName) {
  const jsonPath = path.join(DATA_DIR, jsonFileName);

  if (!fs.existsSync(jsonPath)) {
    console.log(`⚠️  File not found, skipping: ${jsonFileName}`);
    return;
  }

  const data = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));

  const jsContent = `const ${variableName} = ${JSON.stringify(data, null, 2)};\n\nmodule.exports = ${variableName};\n`;

  const jsFileName = jsonFileName.replace(".json", ".js");
  const jsPath = path.join(DATA_DIR, jsFileName);

  fs.writeFileSync(jsPath, jsContent, "utf-8");
  console.log(`✅ Generated: ${jsFileName} with ${data.length} records`);
}

console.log("🚀 Generating JS files with raw data...\n");
generateJsWithRawData("deliveries.json", "deliveriesData");
generateJsWithRawData("matches.json", "matchesData");
console.log("\n✨ Done!");