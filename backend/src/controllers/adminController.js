const pool = require('../config/db');

// Site Settings
exports.getSettings = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM site_settings WHERE id = 1');
        res.json(result.rows[0] || {});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateSettings = async (req, res) => {
    try {
        const { logo_url, footer_address, footer_phone, footer_email, facebook_url, twitter_url, instagram_url, linkedin_url, privacy_policy_url, terms_url } = req.body;
        const result = await pool.query(
            `UPDATE site_settings SET logo_url=$1, footer_address=$2, footer_phone=$3, footer_email=$4, 
            facebook_url=$5, twitter_url=$6, instagram_url=$7, linkedin_url=$8, privacy_policy_url=$9, terms_url=$10, updated_at=NOW()
            WHERE id=1 RETURNING *`,
            [logo_url, footer_address, footer_phone, footer_email, facebook_url, twitter_url, instagram_url, linkedin_url, privacy_policy_url, terms_url]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Navigation Menu
exports.getMenuItems = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM navigation_menu ORDER BY order_index');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createMenuItem = async (req, res) => {
    try {
        const { label, link, order_index, is_active } = req.body;
        const result = await pool.query(
            'INSERT INTO navigation_menu (label, link, order_index, is_active) VALUES ($1, $2, $3, $4) RETURNING *',
            [label, link, order_index || 0, is_active !== false]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateMenuItem = async (req, res) => {
    try {
        const { id } = req.params;
        const { label, link, order_index, is_active } = req.body;
        const result = await pool.query(
            'UPDATE navigation_menu SET label=$1, link=$2, order_index=$3, is_active=$4 WHERE id=$5 RETURNING *',
            [label, link, order_index, is_active, id]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteMenuItem = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM navigation_menu WHERE id=$1', [id]);
        res.json({ message: 'Menu item deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Hero Section
exports.getHero = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM hero_section WHERE id = 1');
        res.json(result.rows[0] || {});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateHero = async (req, res) => {
    try {
        const { headline, subtext, cta_text, cta_link, background_image } = req.body;
        const result = await pool.query(
            'UPDATE hero_section SET headline=$1, subtext=$2, cta_text=$3, cta_link=$4, background_image=$5, updated_at=NOW() WHERE id=1 RETURNING *',
            [headline, subtext, cta_text, cta_link, background_image]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Highlights
exports.getHighlights = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM highlights ORDER BY order_index');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createHighlight = async (req, res) => {
    try {
        const { icon, title, order_index, is_active } = req.body;
        const result = await pool.query(
            'INSERT INTO highlights (icon, title, order_index, is_active) VALUES ($1, $2, $3, $4) RETURNING *',
            [icon, title, order_index || 0, is_active !== false]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateHighlight = async (req, res) => {
    try {
        const { id } = req.params;
        const { icon, title, order_index, is_active } = req.body;
        const result = await pool.query(
            'UPDATE highlights SET icon=$1, title=$2, order_index=$3, is_active=$4 WHERE id=$5 RETURNING *',
            [icon, title, order_index, is_active, id]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteHighlight = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM highlights WHERE id=$1', [id]);
        res.json({ message: 'Highlight deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Categories
exports.getCategories = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM categories ORDER BY order_index');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createCategory = async (req, res) => {
    try {
        const { name, slug, image_url, order_index, is_active } = req.body;
        const result = await pool.query(
            'INSERT INTO categories (name, slug, image_url, order_index, is_active) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [name, slug, image_url, order_index || 0, is_active !== false]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, slug, image_url, order_index, is_active } = req.body;
        const result = await pool.query(
            'UPDATE categories SET name=$1, slug=$2, image_url=$3, order_index=$4, is_active=$5 WHERE id=$6 RETURNING *',
            [name, slug, image_url, order_index, is_active, id]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM categories WHERE id=$1', [id]);
        res.json({ message: 'Category deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Services
exports.getServices = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM services ORDER BY order_index');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createService = async (req, res) => {
    try {
        const { title, description, image_url, link, order_index, is_active } = req.body;
        const result = await pool.query(
            'INSERT INTO services (title, description, image_url, link, order_index, is_active) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [title, description, image_url, link, order_index || 0, is_active !== false]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateService = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, image_url, link, order_index, is_active } = req.body;
        const result = await pool.query(
            'UPDATE services SET title=$1, description=$2, image_url=$3, link=$4, order_index=$5, is_active=$6 WHERE id=$7 RETURNING *',
            [title, description, image_url, link, order_index, is_active, id]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteService = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM services WHERE id=$1', [id]);
        res.json({ message: 'Service deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Testimonials
exports.getTestimonials = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM testimonials ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createTestimonial = async (req, res) => {
    try {
        const { name, rating, review_text, date, is_active } = req.body;
        const result = await pool.query(
            'INSERT INTO testimonials (name, rating, review_text, date, is_active) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [name, rating, review_text, date || new Date(), is_active !== false]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateTestimonial = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, rating, review_text, date, is_active } = req.body;
        const result = await pool.query(
            'UPDATE testimonials SET name=$1, rating=$2, review_text=$3, date=$4, is_active=$5 WHERE id=$6 RETURNING *',
            [name, rating, review_text, date, is_active, id]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteTestimonial = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM testimonials WHERE id=$1', [id]);
        res.json({ message: 'Testimonial deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CTA Buttons
exports.getCtaButtons = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM cta_buttons ORDER BY order_index');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createCtaButton = async (req, res) => {
    try {
        const { label, link, order_index, is_active } = req.body;
        const result = await pool.query(
            'INSERT INTO cta_buttons (label, link, order_index, is_active) VALUES ($1, $2, $3, $4) RETURNING *',
            [label, link, order_index || 0, is_active !== false]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateCtaButton = async (req, res) => {
    try {
        const { id } = req.params;
        const { label, link, order_index, is_active } = req.body;
        const result = await pool.query(
            'UPDATE cta_buttons SET label=$1, link=$2, order_index=$3, is_active=$4 WHERE id=$5 RETURNING *',
            [label, link, order_index, is_active, id]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteCtaButton = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM cta_buttons WHERE id=$1', [id]);
        res.json({ message: 'CTA button deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CTA Panel
exports.getCtaPanel = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM cta_panel WHERE id = 1');
        res.json(result.rows[0] || {});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateCtaPanel = async (req, res) => {
    try {
        const { image_url, title, description } = req.body;
        const result = await pool.query(
            'UPDATE cta_panel SET image_url=$1, title=$2, description=$3, updated_at=NOW() WHERE id=1 RETURNING *',
            [image_url, title, description]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Newsletter Section
exports.getNewsletterSection = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM newsletter_section WHERE id = 1');
        res.json(result.rows[0] || {});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateNewsletterSection = async (req, res) => {
    try {
        const { title, description } = req.body;
        const result = await pool.query(
            'UPDATE newsletter_section SET title=$1, description=$2, updated_at=NOW() WHERE id=1 RETURNING *',
            [title, description]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Newsletter Subscribers
exports.getSubscribers = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM newsletter_subscribers ORDER BY subscribed_at DESC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Section Titles
exports.getProductCategoriesSection = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM product_categories_section WHERE id = 1');
        res.json(result.rows[0] || {});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateProductCategoriesSection = async (req, res) => {
    try {
        const { title, description } = req.body;
        const result = await pool.query(
            'UPDATE product_categories_section SET title=$1, description=$2, updated_at=NOW() WHERE id=1 RETURNING *',
            [title, description]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getServicesSection = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM services_section WHERE id = 1');
        res.json(result.rows[0] || {});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateServicesSection = async (req, res) => {
    try {
        const { title, description } = req.body;
        const result = await pool.query(
            'UPDATE services_section SET title=$1, description=$2, updated_at=NOW() WHERE id=1 RETURNING *',
            [title, description]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getTestimonialsSection = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM testimonials_section WHERE id = 1');
        res.json(result.rows[0] || {});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateTestimonialsSection = async (req, res) => {
    try {
        const { title } = req.body;
        const result = await pool.query(
            'UPDATE testimonials_section SET title=$1, updated_at=NOW() WHERE id=1 RETURNING *',
            [title]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
