const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/whatsapp.controller");

router.post("/send-otp", ctrl.sendOtp);
router.post("/verify-otp", ctrl.verifyOtp);
router.post("/send-message", ctrl.sendMessage);

module.exports = router;
