const express = require('express');
const fileRouter = express.Router();
const fileController = require('../controllers/fileController');

// Protected download route - requires authentication
fileRouter.get('/download/image/:filename', fileController.downloadImage);

// Image serving route - can be protected or public based on requirements
fileRouter.get('/serve/image/:filename', fileController.serveImage);

module.exports = fileRouter;
