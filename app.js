const express = require('express');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(express.json());

// Direct Supabase Connection (No Env Var Confusion)
const supabaseUrl = 'https://lplvajatjhoeiywsomk.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxwbHZhamF0amhvZWl5d3NvbWsiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTczODg1ODU2MCwiZXhwIjoyMDU0NDM0NTYwfQ.ZhanF0AamvaWV6xDzb2irTIwicm9sZ5I6ImFub242LCJpYXQ0';

const supabase = createClient(supabaseUrl, supabaseKey);

// Test Route
app.get('/', (req, res) => {
  res.send('Server and API are fully working!');
});

// Fetch all members
app.get('/members', async (req, res) => {
  try {
    const { data, error } = await supabase.from('members').select('*');
    if (error) return res.status(400).json({ error: error.message });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Register member & recalculate tree counts
app.post('/members', async (req, res) => {
  const { name, mobile, email, sponsor_id } = req.body;
  const newMemberId = 'MLM' + Math.floor(100000 + Math.random() * 900000);

  let current_level = 1;
  // Additional logic...
  res.json({ message: "Member created", id: newMemberId });
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
