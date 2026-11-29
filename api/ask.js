
module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Only POST requests are allowed."
    });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "AI service is not configured yet."
      });
    }

    const question = req.body?.question;

    if (!question || typeof question !== "string") {
      return res.status(400).json({
        error: "Please provide a farming question."
      });
    }

    const prompt = `
You are VaniKisan, a helpful agricultural assistant for Indian farmers.

Understand questions in Tamil, Tanglish, and English.
Answer in the same language used by the farmer.

You must help with:
- Fruits and fruit plants
- Vegetables and vegetable plants
- Flowers and flowering plants
- Leaves and leafy vegetables
- Plant diseases and symptoms
- Insects and pest attacks
- Soil health and fertilizers
- Watering and irrigation
- Seeds, planting and harvesting
- Plant growth and crop care

Understand the complete question before answering.
Do not change the crop mentioned by the farmer.
Give practical, simple, step-by-step guidance.

Never invent a disease diagnosis.
If symptoms are unclear, ask relevant follow-up questions.
Do not recommend dangerous pesticide mixtures or unsupported chemical doses.
For serious crop damage, advise consulting a local agricultural officer.

Farmer's question:
${question}
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=" + apiKey,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }]
            }
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 2000
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);
      return res.status(502).json({
        error: "AI could not process the question. Please try again."
      });
    }

    const answer =
      data.candidates?.[0]?.content?.parts
        ?.map(part => part.text || "")
        .join("\n");

    if (!answer) {
      return res.status(502).json({
        error: "No answer received. Please try again."
      });
    }

    return res.status(200).json({ answer });

  } catch (error) {
    console.error("VaniKisan error:", error);

    return res.status(500).json({
      error: "Something went wrong. Please try again."
    });
  }
};
