const fs = require("node:fs")

const copies = [
  [
    "C:\\Users\\Gadget 360\\AppData\\Roaming\\Code\\agentSessionData\\b39292ca-7335-45d1-86c6-0f6938604267\\attachments\\a3d35c68-f673-4a47-acb0-43aeb9e406da\\Pasted Image.png",
    "public/banner-4.png",
  ],
  [
    "C:\\Users\\Gadget 360\\AppData\\Roaming\\Code\\agentSessionData\\b39292ca-7335-45d1-86c6-0f6938604267\\attachments\\e1cebddd-9efc-403c-a1f6-0c4300fc8f27\\Pasted Image 2.png",
    "public/banner-5.png",
  ],
]

for (const [source, destination] of copies) {
  fs.copyFileSync(source, destination)
}
