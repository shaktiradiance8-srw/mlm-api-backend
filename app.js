const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const fetch = require('node-fetch');

const app = express();
app.use(express.json());

const supabaseUrl = process.env.SUPABASE_URL || 'https://lplvajatjhoeiywsomk.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false },
  global: { fetch: fetch }
});

// Root route check
app.get('/', (req, res) => {
  res.send('MLM Backend Server is Active!');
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

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
