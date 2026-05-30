const express = require("express");
const router = express.Router();

const {
  predict,
  getHistory,
} = require(
  "../controllers/chatbotController"
);

router.post(
  "/predict",
  predict
);

router.get(
  "/history",
  getHistory
);

module.exports = router;