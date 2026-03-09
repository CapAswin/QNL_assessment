const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const adminController = require("../controllers/adminController");

// Site Settings
router.get("/settings", authMiddleware, adminController.getSettings);
router.put("/settings", authMiddleware, adminController.updateSettings);

// Navigation Menu
router.get("/menu", authMiddleware, adminController.getMenuItems);
router.post("/menu", authMiddleware, adminController.createMenuItem);
router.put("/menu/:id", authMiddleware, adminController.updateMenuItem);
router.delete("/menu/:id", authMiddleware, adminController.deleteMenuItem);

// Hero Section
router.get("/hero", authMiddleware, adminController.getHero);
router.put("/hero", authMiddleware, adminController.updateHero);

// Highlights
router.get("/highlights", authMiddleware, adminController.getHighlights);
router.post("/highlights", authMiddleware, adminController.createHighlight);
router.put("/highlights/:id", authMiddleware, adminController.updateHighlight);
router.delete("/highlights/:id", authMiddleware, adminController.deleteHighlight);

// Categories
router.get("/categories", authMiddleware, adminController.getCategories);
router.post("/categories", authMiddleware, adminController.createCategory);
router.put("/categories/:id", authMiddleware, adminController.updateCategory);
router.delete("/categories/:id", authMiddleware, adminController.deleteCategory);

// Services
router.get("/services", authMiddleware, adminController.getServices);
router.post("/services", authMiddleware, adminController.createService);
router.put("/services/:id", authMiddleware, adminController.updateService);
router.delete("/services/:id", authMiddleware, adminController.deleteService);

// Testimonials
router.get("/testimonials", authMiddleware, adminController.getTestimonials);
router.post("/testimonials", authMiddleware, adminController.createTestimonial);
router.put("/testimonials/:id", authMiddleware, adminController.updateTestimonial);
router.delete("/testimonials/:id", authMiddleware, adminController.deleteTestimonial);

// CTA Buttons
router.get("/cta-buttons", authMiddleware, adminController.getCtaButtons);
router.post("/cta-buttons", authMiddleware, adminController.createCtaButton);
router.put("/cta-buttons/:id", authMiddleware, adminController.updateCtaButton);
router.delete("/cta-buttons/:id", authMiddleware, adminController.deleteCtaButton);

// CTA Panel
router.get("/cta-panel", authMiddleware, adminController.getCtaPanel);
router.put("/cta-panel", authMiddleware, adminController.updateCtaPanel);

// Newsletter Section
router.get("/newsletter-section", authMiddleware, adminController.getNewsletterSection);
router.put("/newsletter-section", authMiddleware, adminController.updateNewsletterSection);
router.get("/subscribers", authMiddleware, adminController.getSubscribers);

// Section Titles
router.get("/product-categories-section", authMiddleware, adminController.getProductCategoriesSection);
router.put("/product-categories-section", authMiddleware, adminController.updateProductCategoriesSection);
router.get("/services-section", authMiddleware, adminController.getServicesSection);
router.put("/services-section", authMiddleware, adminController.updateServicesSection);
router.get("/testimonials-section", authMiddleware, adminController.getTestimonialsSection);
router.put("/testimonials-section", authMiddleware, adminController.updateTestimonialsSection);

module.exports = router;