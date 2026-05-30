const diseases = require("../data/diseases.json");
const predictDisease = require("../utils/predictor");
const extractSymptoms = require("../utils/symptomExtractor");
const ChatHistory = require("../models/ChatHistory");

const predict = async (req, res) => {
  try {
    const { symptoms } = req.body;

    // Validate input
    if (!symptoms) {
      return res.status(400).json({
        message: "Please provide symptoms"
      });
    }

    // Extract symptoms
    const userSymptoms =
      extractSymptoms(symptoms);

    // Predict disease
    const result = predictDisease(
      userSymptoms,
      diseases
    );

    // Get top prediction
    const topDisease = result[0];

    // Save chat history in MongoDB (optional - won't crash if DB unavailable)
    try {
      await ChatHistory.create({
        userMessage: symptoms,
        prediction: topDisease.disease,
        confidence: Number(topDisease.score),
        recommendation:
          topDisease.recommendation
      });
    } catch (dbError) {
      console.warn("Could not save to database:", dbError.message);
      // Continue anyway - API still works
    }

    // Send response
    res.json(result);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

// Get all chat history
const getHistory = async (req, res) => {
  try {

    const history =
      await ChatHistory.find().sort({
        createdAt: -1
      });

    res.json(history);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

module.exports = {
  predict,
  getHistory
};