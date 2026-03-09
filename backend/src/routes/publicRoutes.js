const express = require('express');
const router = express.Router();
const homeController = require('../controllers/homeController');
const newsletterController = require('../controllers/newsletterController');

router.get('/home', homeController.getHome);
router.post('/newsletter', newsletterController.subscribe);

module.exports = router;
