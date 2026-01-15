const { initWhatsApp } = require("../services/whatsapp.service");
const { v4: uuidv4 } = require("uuid");

const otpStore = {}; // { phone: { otp, expires } }

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000);
}

// 🔐 Send OTP
exports.sendOtp = async (req, res) => {
  const { phone, message } = req.body;
  if (!phone) return res.status(400).json({ error: "Phone required" });

  const client = initWhatsApp();
  const otp = generateOTP();

  otpStore[phone] = {
    otp,
    expires: Date.now() + 5 * 60 * 1000, // 5 min
  };

  const text =
    message ||
    `Your OTP is *${otp}*\nDo not share this code with anyone.`;

  await client.sendMessage(`${phone}@c.us`, text);

  console.log(`[OTP SENT] ${phone} -> ${otp}`);
  res.json({ success: true });
};

// ✅ Verify OTP
exports.verifyOtp = (req, res) => {
  const { phone, otp } = req.body;

  const record = otpStore[phone];
  if (!record) return res.status(400).json({ error: "OTP not found" });

  if (Date.now() > record.expires)
    return res.status(400).json({ error: "OTP expired" });

  if (parseInt(otp) !== record.otp)
    return res.status(400).json({ error: "Invalid OTP" });

  delete otpStore[phone];
  const token = uuidv4();

  console.log(`[OTP VERIFIED] ${phone}`);
  res.json({ success: true, token });
};

// 💬 Custom Message API
exports.sendMessage = async (req, res) => {
  const { phone, message } = req.body;
  if (!phone || !message)
    return res.status(400).json({ error: "Phone & message required" });

  const client = initWhatsApp();
  await client.sendMessage(`${phone}@c.us`, message);

  console.log(`[MSG SENT] ${phone}`);
  res.json({ success: true });
};
