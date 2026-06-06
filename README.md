# AI-Powered Support Assistant

A full-stack web application where customers can submit support requests and receive AI-generated responses based on a defined support policy.

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- AI Provider: Cloudflare Workers AI (Llama 3.1 8B)

## Getting Started

### Prerequisites

- Node.js v18+
- A Cloudflare account (free) with Workers AI enabled

### 1. Clone the repository

```bash
git clone https://github.com/Hodlsensei/ai-support-assistant.git
cd ai-support-assistant
```

### 2. Set up the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server/` folder:
CLOUDFLARE_API_TOKEN=your_cloudflare_api_token_here
CLOUDFLARE_ACCOUNT_ID=your_cloudflare_account_id_here
PORT=5000

#### How to get your Cloudflare credentials

1. Go to [https://dash.cloudflare.com](https://dash.cloudflare.com)
2. Your Account ID is on the right side of your account home page
3. Go to AI → Workers AI → Use REST API to generate an **API Token**

### 3. Set up the Frontend

```bash
cd ../client
npm install
```

### 4. Run the Application

Open two terminals:

Terminal 1 — Backend:
```bash
cd server
node src/index.js
```

Terminal 2 — Frontend:
```bash
cd client
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173)

## How It Works

1. Customer enters their name or Customer ID and types a support request
2. The frontend sends the request to the Express backend
3. The backend looks up the customer in the mock dataset
4. It builds a prompt combining the support policy and customer context
5. The prompt is sent to Cloudflare Workers AI (Llama 3.1 8B)
6. The AI returns a response — APPROVED, DENIED, or ESCALATED
7. The frontend displays the response with a status badge

## Support Policy

- Refunds allowed within 14 days of purchase
- Final sale items are not refundable
- Orders above $500 are escalated to a human agent
- Damaged or incorrect items may qualify for a refund

## Mock Customers

| ID   | Name          | Item                 | Amount |
|------|---------------|----------------------|--------|
| C001 | Alice Johnson | Wireless Headphones  | $120   |
| C002 | Bob Smith     | Smart Watch          | $340   |
| C003 | Carol White   | Phone Case           | $75    |
| C004 | David Brown   | Laptop Stand         | $650   |
| C005 | Eva Green     | Mechanical Keyboard  | $200   |
| C006 | Frank Lee     | USB Hub              | $90    |
| C007 | Grace Kim     | Monitor              | $430   |
| C008 | Henry Adams   | Mouse Pad            | $55    |

## Using a Different AI Provider

The backend is designed to be provider-agnostic. To switch providers:

- Anthropic Claude: Install `@anthropic-ai/sdk`, set `ANTHROPIC_API_KEY` in `.env`
- OpenAI: Install `openai`, set `OPENAI_API_KEY` in `.env`
- Google Gemini: Install `@google/genai`, set `GEMINI_API_KEY` in `.env`
