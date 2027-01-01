import fs from "node:fs"

const source =
  "C:\\Users\\Gadget 360\\AppData\\Roaming\\Code\\agentSessionData\\b39292ca-7335-45d1-86c6-0f6938604267\\attachments\\2f4f544c-58b5-4e1e-b44a-951a32b5ba4a\\Salora-logo.png"

fs.copyFileSync(source, "public/salora-logo.png")
