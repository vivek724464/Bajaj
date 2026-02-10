const { OFFICIAL_EMAIL } = require("../config/constants.js");
const { fibonacci, isPrime, lcm, hcf } = require("../utils/mathUtil.js");
const { askAI } = require("../services/aiService.js");

const errorResponse = (res, status, message) =>
  res.status(status).json({
    is_success: false,
    official_email: OFFICIAL_EMAIL,
    error: message
  });

const handleBFHL = async (req, res) => {
  try {
    // Body must exist and be an object
    if (!req.body || typeof req.body !== "object") {
      return errorResponse(res, 400, "Request body must be a JSON object");
    }

    const keys = Object.keys(req.body);

    // Exactly one key allowed
    if (keys.length !== 1) {
      return errorResponse(res, 400, "Exactly one key is required");
    }

    const key = keys[0];
    const value = req.body[key];
    let data;

    switch (key) {
      case "fibonacci": {
        if (
          typeof value !== "number" ||
          !Number.isInteger(value) ||
          value < 0
        ) {
          return errorResponse(
            res,
            400,
            "Fibonacci input must be a non-negative integer"
          );
        }

        data = fibonacci(value);
        break;
      }

      case "prime": {
        if (!Array.isArray(value)) {
          return errorResponse(res, 400, "Prime input must be an array");
        }

        const nums = value.filter(
          (n) => typeof n === "number" && Number.isInteger(n)
        );

        data = nums.filter(isPrime);
        break;
      }

      case "lcm": {
        if (!Array.isArray(value) || value.length === 0) {
          return errorResponse(res, 400, "LCM input must be a non-empty array");
        }

        if (
          !value.every(
            (n) => typeof n === "number" && Number.isInteger(n) && n > 0
          )
        ) {
          return errorResponse(
            res,
            400,
            "LCM array must contain positive integers only"
          );
        }

        data = lcm(value);
        break;
      }

      case "hcf": {
        if (!Array.isArray(value) || value.length === 0) {
          return errorResponse(res, 400, "HCF input must be a non-empty array");
        }

        if (
          !value.every(
            (n) => typeof n === "number" && Number.isInteger(n) && n > 0
          )
        ) {
          return errorResponse(
            res,
            400,
            "HCF array must contain positive integers only"
          );
        }

        data = hcf(value);
        break;
      }

      case "AI": {
        if (typeof value !== "string" || value.trim().length === 0) {
          return errorResponse(res, 400, "AI input must be a non-empty string");
        }

        try {
          data = await askAI(value.trim());
        } catch (aiError) {
          console.error("AI error:", aiError.message);
          return errorResponse(res, 502, "AI service unavailable");
        }

        break;
      }

      default:
        return errorResponse(res, 400, "Invalid key");
    }

    return res.status(200).json({
      is_success: true,
      official_email: OFFICIAL_EMAIL,
      data
    });

  } catch (error) {
    console.error("Unhandled error:", error);
    return errorResponse(res, 500, "Internal Server Error");
  }
};

module.exports = {
  handleBFHL
};
