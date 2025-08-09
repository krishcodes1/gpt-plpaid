import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { Configuration, PlaidApi, PlaidEnvironments } from 'plaid';

const app = express();
app.use(bodyParser.json());

// CORS
const allowed = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowed.includes(origin)) return cb(null, true);
    return cb(new Error(`Origin ${origin} not allowed by CORS`));
  }
}));

// Plaid client
const cfg = new Configuration({
  basePath: PlaidEnvironments[(process.env.PLAID_ENV || 'sandbox')],
  baseOptions: {
    headers: {
      'PLAID-CLIENT-ID': process.env.PLAID_CLIENT_ID,
      'PLAID-SECRET': process.env.PLAID_SECRET,
    }
  }
});
const plaid = new PlaidApi(cfg);

// In-memory store for demo. Replace with DB in production.
const items = new Map(); // item_id -> { access_token }

// Health
app.get('/health', (_, res) => res.json({ ok: true }));

// Plaid routes ...
// (Keep the rest of the routes from the original code block unchanged)

app.listen(process.env.PORT || 3000, () => {
  console.log(`API up on ${process.env.PORT || 3000}`);
});