const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function aiReview(code) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
You are an AI Code Reviewer.

Review the following code and provide:
1. Code Quality
2. Possible Bugs
3. Improvements
4. Security Suggestions

Code:
${code}
      `,
    });

    return response.text;

  } catch (error) {

    console.log("Gemini Error:", error);

    return `
AI Review (Fallback)

Gemini API quota exceeded or is temporarily unavailable.

Basic Suggestions:
1. Use meaningful variable names.
2. Add comments to improve readability.
3. Improve error handling using try/catch.
4. Validate all user inputs.
5. Remove unnecessary console.log statements before deployment.
6. Follow proper code formatting and indentation.
7. Break large functions into smaller reusable functions.
8. Keep sensitive information out of the source code.
`;

  }
}

module.exports = aiReview;