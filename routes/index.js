const authRoutes = require('./authRoutes');
const folderRoutes = require('./folderRoutes');
const fileRoutes = require('./fileRoutes');

module.exports = (app) => {
  app.use('/api/auth', authRoutes);
  app.use('/api/folders', folderRoutes);
  app.use('/api/files', fileRoutes);
  
  // Serve uploaded files
  app.use('/uploads', require('express').static('uploads'));
};
