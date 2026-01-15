const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

let client;

function initWhatsApp() {
  if (client) return client;

  client = new Client({
    authStrategy: new LocalAuth({
      clientId: "otp-server",
      dataPath: "./sessions",
    }),
    puppeteer: {
      headless: true,
    //   executablePath: "/usr/bin/chromium-browser",
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    },
  });

//   client.on("qr", (qr) => {
//     console.log("Scan QR to login WhatsApp");
//     qrcode.generate(qr, { small: true });
//   });
client.on("qr", (qr) => {
  console.clear();
  console.log("📲 Scan QR with WhatsApp");
  qrcode.generate(qr, {
    small: true,
  });
});
  client.on("ready", () => {
    console.log("WhatsApp Client Ready ✅");
  });

  client.initialize();
  return client;
}

module.exports = { initWhatsApp };
