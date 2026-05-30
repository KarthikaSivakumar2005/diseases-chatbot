const mongoose = require("mongoose");

const chatHistorySchema = new mongoose.Schema(
  {
    userMessage: {
      type: String,
      required: true,
    },
    prediction: {
      type: String,
      required: true,
    },
    confidence: {
      type: Number,
      required: true,
    },
    recommendation: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "ChatHistory",
  chatHistorySchema
);