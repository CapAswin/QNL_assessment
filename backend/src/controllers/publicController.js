const pool = require('../config/db');

exports.getHomePageData = async (req, res) => {
    try {
        const [
            settings,
            menu,
            hero,
            highlights,
            categoriesSection,
            categories,
            servicesSection,
            services,
            testimonialsSection,
            testimonials,
            ctaButtons,
            ctaPanel,
            newsletterSection
        ] = await Promise.all([
            pool.query('SELECT * FROM site_settings WHERE id = 1'),
            pool.query('SELECT * FROM navigation_menu WHERE is_active = true ORDER BY order_index'),
            pool.query('SELECT * FROM hero_section WHERE id = 1'),
            pool.query('SELECT * FROM highlights WHERE is_active = true ORDER BY order_index'),
            pool.query('SELECT * FROM product_categories_section WHERE id = 1'),
            pool.query('SELECT * FROM categories WHERE is_active = true ORDER BY order_index'),
            pool.query('SELECT * FROM services_section WHERE id = 1'),
            pool.query('SELECT * FROM services WHERE is_active = true ORDER BY order_index'),
            pool.query('SELECT * FROM testimonials_section WHERE id = 1'),
            pool.query('SELECT * FROM testimonials WHERE is_active = true ORDER BY created_at DESC'),
            pool.query('SELECT * FROM cta_buttons WHERE is_active = true ORDER BY order_index'),
            pool.query('SELECT * FROM cta_panel WHERE id = 1'),
            pool.query('SELECT * FROM newsletter_section WHERE id = 1')
        ]);

        res.json({
            settings: settings.rows[0] || {},
            navigation: menu.rows,
            hero: hero.rows[0] || {},
            highlights: highlights.rows,
            productCategories: {
                section: categoriesSection.rows[0] || {},
                items: categories.rows
            },
            services: {
                section: servicesSection.rows[0] || {},
                items: services.rows
            },
            testimonials: {
                section: testimonialsSection.rows[0] || {},
                items: testimonials.rows
            },
            ctaButtons: ctaButtons.rows,
            ctaPanel: ctaPanel.rows[0] || {},
            newsletter: newsletterSection.rows[0] || {}
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
