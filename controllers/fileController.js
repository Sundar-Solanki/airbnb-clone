const path = require('path');
const fs = require('fs');

exports.downloadImage = (req, res, next) => {
  // Check if user is authenticated
  if (!req.session.isLoggedIn) {
    return res.status(401).json({ error: 'Unauthorized. Please login to download files.' });
  }

  const { filename } = req.params;
  
  // Sanitize filename to prevent directory traversal attacks
  const sanitizedFilename = path.basename(filename);
  const filePath = path.join(__dirname, '../uploads/images', sanitizedFilename);

  // Check if file exists
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'File not found' });
  }

  // Set appropriate headers for download
  res.setHeader('Content-Disposition', `attachment; filename="${sanitizedFilename}"`);
  res.setHeader('Content-Type', 'image/jpeg'); // Adjust based on file type if needed

  // Stream the file to the response
  const fileStream = fs.createReadStream(filePath);
  fileStream.pipe(res);
  
  fileStream.on('error', (err) => {
    console.error('Error streaming file:', err);
    res.status(500).json({ error: 'Error downloading file' });
  });
};

exports.serveImage = (req, res, next) => {
  // This serves images for viewing (not downloading)
  // Can be used with or without authentication depending on requirements
  
  const { filename } = req.params;
  const sanitizedFilename = path.basename(filename);
  const filePath = path.join(__dirname, '../uploads/images', sanitizedFilename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'File not found' });
  }

  // Determine content type based on file extension
  const ext = path.extname(sanitizedFilename).toLowerCase();
  const contentTypes = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif'
  };

  res.setHeader('Content-Type', contentTypes[ext] || 'application/octet-stream');
  
  const fileStream = fs.createReadStream(filePath);
  fileStream.pipe(res);
  
  fileStream.on('error', (err) => {
    console.error('Error serving file:', err);
    res.status(500).json({ error: 'Error serving file' });
  });
};
