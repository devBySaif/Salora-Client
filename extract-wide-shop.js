const fs = require("node:fs")

const file =
  "C:\\Users\\GADGET~1\\AppData\\Local\\Temp\\1798750095233-copilot-tool-output-c09229addb05439a861a8e31f2e15ac4.txt"
const text = fs.readFileSync(file, "utf8")
const start = text.indexOf('{"total":')
const json = JSON.parse(text.slice(start))

for (const result of json.results) {
  console.log(result.id, result.urls.raw)
}
