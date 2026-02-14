import express from "express";
import { db } from "../db.js";
import { getAIResponse } from "../services/aiService.js";

const router = express.Router();

router.post("/", async (req, res) => {
  // 1. Get data from Frontend
  const { full_name, mood_text } = req.body;

  try {
    // 2. Create the User (This allows different names every time)
    const [userResult] = await db.query(
      "INSERT INTO users (full_name) VALUES (?)",
      [full_name]
    );

    // 3. FIX: Capture the ID correctly from the result object
    const newId = userResult.insertId;

    // --- LOG ONLY USER ID TO VS CODE TERMINAL ---
    console.log(`New entry received from User ID: ${newId}`);

    // 4. Save the Mood using that new ID
    const [moodResult] = await db.query(
      "INSERT INTO mood_entries (user_id, mood_text) VALUES (?, ?)",
      [newId, mood_text]
    );

    // 5. Get AI Response
    const aiMessage = await getAIResponse(mood_text);

    // 6. Save AI Response
    await db.query(
      "INSERT INTO ai_responses (mood_entry_id, ai_message) VALUES (?, ?)",
      [moodResult.insertId, aiMessage]
    );

    res.json({ message: "Mood saved", aiMessage });

  } catch (err) {
    // This will print the EXACT database error if it fails
    console.error("❌ DB ERROR:", err.message); 
    res.status(500).json({ error: "Could not save." });
  }
});

// GET: View All
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT u.full_name, m.mood_text, a.ai_message, m.created_at
      FROM users u
      JOIN mood_entries m ON u.id = m.user_id
      JOIN ai_responses a ON m.id = a.mood_entry_id
      ORDER BY m.created_at DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
export default router;