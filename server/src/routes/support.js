const express = require("express");
const router = express.Router();
const customers = require("../data/customers");
const policy = require("../data/policy");

router.post("/", async (req, res) => {
  const { customerId, name, request } = req.body;

  if (!request) {
    return res.status(400).json({ error: "Support request is required." });
  }

  const customer = customers.find(
    (c) =>
      c.id === customerId ||
      c.name.toLowerCase() === name?.toLowerCase()
  );

  const customerContext = customer
    ? `Customer Info:
    - Name: ${customer.name}
    - Order: ${customer.item}
    - Amount: $${customer.amount}
    - Order Date: ${customer.orderDate}
    - Final Sale: ${customer.finalSale ? "Yes" : "No"}`
    : `No matching customer found for ID "${customerId}" or name "${name}". Handle as a general inquiry.`;

  const systemPrompt = `You are a helpful customer support AI assistant.
Use the support policy and customer information below to respond to the request.
Always be polite and professional.
Clearly state whether the request is: APPROVED, DENIED, or ESCALATED.
End your response with one of these on its own line: [APPROVED], [DENIED], or [ESCALATED].

${policy}

${customerContext}`;

  try {
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/@cf/meta/llama-3.1-8b-instruct`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: request },
          ],
        }),
      }
    );

    const data = await response.json();
    console.log("Cloudflare response:", JSON.stringify(data));
    const aiReply = data.result?.response || data.result?.generated_text || "No response generated.";
    res.json({ reply: aiReply, customer: customer || null });
  } catch (error) {
    console.error("Cloudflare AI error:", error);
    res.status(500).json({ error: "Failed to get AI response." });
  }
});

module.exports = router;