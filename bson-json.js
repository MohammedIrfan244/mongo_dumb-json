const fs = require("fs");
const BSON = require("bson");
const path = require("path");

function convertBSONtoJSON(srcName) {
  const srcPath = path.join("src", srcName);
  const jsonName = srcName.replace(".bson", ".json");
  const targetPath = path.join("target", jsonName);

  console.log(`Reading BSON dump: ${srcPath}`);

  const buffer = fs.readFileSync(srcPath);
  let index = 0;
  const docs = [];

  while (index < buffer.length) {
    const docSize = buffer.readInt32LE(index);

    const docBuffer = buffer.slice(index, index + docSize);
    const doc = BSON.deserialize(docBuffer);

    docs.push(doc);

    index += docSize;
  }

  fs.writeFileSync(targetPath, JSON.stringify(docs, null, 2));
  console.log(`✔ Converted ${docs.length} documents → target/${jsonName}`);
}

module.exports = { convertBSONtoJSON };
