require("dotenv").config();
const pool = require('../config/db');
const fs = require('fs');
const path = require('path');

async function initDatabase() {
    try {
        // Drop all existing tables
        await pool.query(`
            DROP TABLE IF EXISTS testimonials_section CASCADE;
            DROP TABLE IF EXISTS services_section CASCADE;
            DROP TABLE IF EXISTS product_categories_section CASCADE;
            DROP TABLE IF EXISTS newsletter_subscribers CASCADE;
            DROP TABLE IF EXISTS newsletter_section CASCADE;
            DROP TABLE IF EXISTS cta_panel CASCADE;
            DROP TABLE IF EXISTS cta_buttons CASCADE;
            DROP TABLE IF EXISTS testimonials CASCADE;
            DROP TABLE IF EXISTS services CASCADE;
            DROP TABLE IF EXISTS categories CASCADE;
            DROP TABLE IF EXISTS highlights CASCADE;
            DROP TABLE IF EXISTS hero_section CASCADE;
            DROP TABLE IF EXISTS navigation_menu CASCADE;
            DROP TABLE IF EXISTS site_settings CASCADE;
            DROP TABLE IF EXISTS admins CASCADE;
        `);

        const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
        await pool.query(schema);
        console.log('Database schema created successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error creating schema:', error);
        process.exit(1);
    }
}

initDatabase();
