const fs = require("fs");
const { convertBSONtoJSON } = require("./bson-json");
const { convertJSONtoBSON } = require("./json-bson");


const files = fs.readdirSync("src");
for (const file of files) {
  if (file.endsWith(".bson")) {
    convertBSONtoJSON(file);
  } else if (file.endsWith(".json")) {
    convertJSONtoBSON(file);
  }
}