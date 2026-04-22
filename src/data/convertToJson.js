const fs = require("fs");
const path = require("path");

const DATA_DIR = __dirname;

const CSV_FILES = ["deliveries.csv", "matches.csv"];

function csvToJson(csvContent) {
  // Fix: normalize line endings (\r\n or \r → \n)
  const normalized = csvContent.trim().replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  const lines = normalized.split("\n");
  const headers = lines[0].split(",").map((h) => h.trim());

  return lines.slice(1).filter(line => line.trim() !== "").map((line) => {
    const values = [];
    let current = "";
    let insideQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        insideQuotes = !insideQuotes;
      } else if (char === "," && !insideQuotes) {
        values.push(current.trim());
        current = "";
      } else {
        current += char;
      }
    }
    values.push(current.trim());

    return headers.reduce((obj, header, index) => {
      const value = values[index] ?? null;
      obj[header] =
        value !== null && value !== "" && !isNaN(value)
          ? Number(value)
          : value;
      return obj;
    }, {});
  });
}

function convertFile(csvFileName) {
  const csvPath = path.join(DATA_DIR, csvFileName);

  if (!fs.existsSync(csvPath)) {
    console.log(`⚠️  File not found, skipping: ${csvFileName}`);
    return;
  }

  const csvContent = fs.readFileSync(csvPath, "utf-8");
  const jsonData = csvToJson(csvContent);

  const jsonFileName = csvFileName.replace(".csv", ".json");
  const jsonPath = path.join(DATA_DIR, jsonFileName);

  fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2), "utf-8");
  console.log(`✅ Converted: ${csvFileName} → ${jsonFileName} (${jsonData.length} records)`);
}

console.log("🚀 Starting CSV to JSON conversion...\n");
CSV_FILES.forEach(convertFile);
console.log("\n✨ Done! JSON files saved inside the data directory.");