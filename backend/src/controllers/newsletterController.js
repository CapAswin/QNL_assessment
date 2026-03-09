const pool = require('../config/db');

exports.subscribe = async (req, res) => {
    try {
        const { first_name, last_name, email } = req.body;

        if (!first_name || !last_name || !email) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const existing = await pool.query(
            'SELECT * FROM newsletter_subscribers WHERE email = $1',
            [email]
        );

        if (existing.rows.length > 0) {
            return res.status(400).json({ message: 'Email already subscribed' });
        }

        const result = await pool.query(
            'INSERT INTO newsletter_subscribers (first_name, last_name, email) VALUES ($1, $2, $3) RETURNING *',
            [first_name, last_name, email]
        );

        res.status(201).json({ 
            message: 'Successfully subscribed to newsletter',
            subscriber: result.rows[0]
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};