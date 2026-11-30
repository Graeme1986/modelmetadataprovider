const fs = require("fs");

const path = "node_modules/@hashlips-lab/collection-data-updater/dist/lib/DataUpdaters/S3BasicNftMetadataDataUpdater.js";

const oldCode = 'JSON.parse(sourceData.Body.toString())';
const newCode = 'JSON.parse(sourceData.Body.toString().replace(/^\\uFEFF/, ""))';

const code = fs.readFileSync(path, "utf8");

if (code.includes(newCode)) {
    console.log("Metadata BOM fix already applied.");
} else if (code.split(oldCode).length === 2) {
    fs.writeFileSync(path, code.replace(oldCode, newCode));
    console.log("Metadata BOM fix applied successfully.");
} else {
    throw new Error("Metadata parser not found.");
}
