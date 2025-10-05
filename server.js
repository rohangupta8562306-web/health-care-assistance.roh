// server.js
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory data (demo)
const appointments = [];
const resources = [
  { id: 1, title: 'Managing Fever at Home', url: '/guides/fever' },
  { id: 2, title: 'When to Visit a Doctor', url: '/guides/doctor' },
];

// --- Helper function for symptom checking ---
function symptomCheck(symptoms) {
  const lower = symptoms.map(s => s.toLowerCase());
  if (lower.includes('fever') && lower.includes('cough')) {
    return 'Possible flu or viral infection. Rest, hydrate, and monitor temperature.';
  } else if (lower.includes('headache')) {
    return 'Could be stress or dehydration. Drink water and rest.';
  } else {
    return 'No specific match found. Consider consulting a doctor if symptoms persist.';
  }
}

// --- Chatbot API ---
app.post('/api/chat', (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'message required' });

    const msg = message.toLowerCase();
    let reply = 'I’m not sure I understand. Try describing your symptoms.';

    if (msg.includes('symptom')) {
      reply = 'Use the symptom checker at /api/symptom-check with JSON { "symptoms": ["fever", "cough"] }';
    } else if (msg.includes('hello') || msg.includes('hi')) {
      reply = 'Hello! I am your Health Care Assistant. How can I help you today?';
    }

    // Example: OpenAI integration can go here if OPENAI_API_KEY is set.
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// --- Symptom Checker API ---
app.post('/api/symptom-check', (req, res) => {
  try {
    const { symptoms } = req.body;
    if (!Array.isArray(symptoms)) {
      return res.status(400).json({ error: 'symptoms must be an array of strings' });
    }

    const result = symptomCheck(symptoms);
    res.json({ result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// --- Appointments API ---
app.get('/api/appointments', (req, res) => {
  res.json({ appointments });
});

app.post('/api/appointments', (req, res) => {
  try {
    const { name, datetime, reason } = req.body;
    if (!name || !datetime)
      return res.status(400).json({ error: 'name and datetime required' });

    const appt = {
      id: uuidv4(),
      name,
      datetime,
      reason: reason || '',
      createdAt: new Date().toISOString(),
    };
    appointments.push(appt);
    res.status(201).json({ appointment: appt });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// --- Resources API ---
app.get('/api/resources', (req, res) => {
  res.json({ resources });
});

// --- 🔐 Social Login Routes (Mock) ---
app.post('/api/login/twitter', (req, res) => {
  // Simulate successful login
  res.json({ success: true, provider: 'Twitter', user: { name: 'John Doe', handle: '@johndoe' } });
});

app.post('/api/login/linkedin', (req, res) => {
  res.json({ success: true, provider: 'LinkedIn', user: { name: 'Jane Smith', title: 'Healthcare Consultant' } });
});

app.post('/api/login/email', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'email required' });
  res.json({ success: true, provider: 'Email', user: { email } });
});

// --- Fallback for SPA routing ---
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// --- Start server ---
app.listen(PORT, () => {
  console.log(`✅ HealthAssist backend running on http://localhost:${PORT}`);
});
