const fs = require("fs");
const BSON = require("bson");
const path = require("path");

function convertJSONtoBSON(srcName) {
  const srcPath = path.join("src", srcName);
  const bsonName = srcName.replace(".json", ".bson");
  const targetPath = path.join("target", bsonName);

  console.log(`Reading JSON file:  ${srcPath}`);

  const jsonData = JSON.parse(fs.readFileSync(srcPath, "utf8"));

  const buffers = [];

  for (const doc of jsonData) {
    const bson = BSON.serialize(doc);
    buffers.push(bson);
  }

  fs.writeFileSync(targetPath, Buffer.concat(buffers));
  console.log(`✔ Converted ${jsonData.length} documents → target/${bsonName}`);
}

module.exports = { convertJSONtoBSON };
