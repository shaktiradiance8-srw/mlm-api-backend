const express = require('express');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(express.json());

const supabaseUrL = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false },
  global: { fetch: (...args) => fetch(...args) }
});

// Fetch all members
app.get('/members', async (req, res) => {
  const { data, error } = await supabase.from('members').select('*');
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

// Register member & recalculate tree counts
app.post('/members', async (req, res) => {
  const { name, mobile, email, sponsor_id } = req.body;
  const newMemberId = 'MEM' + Math.floor(100000 + Math.random() * 900000);

  let current_level = 1;

  if (sponsor_id) {
    const { data: sponsor } = await supabase
      .from('members')
      .select('current_level')
      .eq('member_id', sponsor_id)
      .single();

    if (sponsor) {
      current_level = sponsor.current_level + 1;
    }
  }

  const { data, error } = await supabase
    .from('members')
    .insert([{ member_id: newMemberId, name, mobile, email, sponsor_id, current_level }]);

  if (error) return res.status(400).json({ error: error.message });

  // Update sponsor counts if sponsor exists
  if (sponsor_id) {
    let currSponsor = sponsor_id;
    while (currSponsor) {
      const { data: parent } = await supabase
        .from('members')
        .select('sponsor_id, total_downline_count, organization_size')
        .eq('member_id', currSponsor)
        .single();

      if (parent) {
        await supabase
          .from('members')
          .update({
            total_downline_count: (parent.total_downline_count || 0) + 1,
            organization_size: (parent.organization_size || 1) + 1
          })
          .eq('member_id', currSponsor);

        currSponsor = parent.sponsor_id;
      } else {
        currSponsor = null;
      }
    }
  }

  res.json({ message: 'Member registered successfully', member_id: newMemberId });
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`MLM Engine running on port ${PORT}`));
