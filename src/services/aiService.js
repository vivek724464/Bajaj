const axios = require("axios");

const askAI = async (question) => {
  try {
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent",
      {
        contents: [
          {
            parts: [
              {
                text: `Answer the following question in EXACTLY ONE WORD.
No punctuation.
No explanation.

Question: ${question}`
              }
            ]
          }
        ]
      },
      {
        params: {
          key: process.env.GEMINI_API_KEY
        },
        timeout: 8000 // prevents hanging
      }
    );

    const text =
      response?.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text || typeof text !== "string") {
      throw new Error("Invalid AI response");
    }

    // Enforce ONE word no matter what
    return text.trim().split(/\s+/)[0];

  } catch (error) {
    console.error("Gemini AI error:", error.message);
    throw new Error("AI_SERVICE_FAILED");
  }
};

module.exports = {
  askAI
};
