const express = require('express');
const router = express.Router();
const {
  uploadFile,
  getFiles,
  getFile,
  downloadFile,
  updateFile,
  deleteFile,
  getStarredFiles,
  getFilesByDate,
} = require('../controllers/fileController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const { body } = require('express-validator');
const { handleValidationErrors } = require('../validators/validationHandler');

// Validation rules
const updateFileValidation = [
  body('name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('File name cannot be empty'),
  body('folder')
    .optional()
    .custom((value) => {
      if (value === null || value === '') return true;
      return /^[0-9a-fA-F]{24}$/.test(value);
    })
    .withMessage('Invalid folder ID'),
  body('isStarred')
    .optional()
    .isBoolean()
    .withMessage('isStarred must be a boolean'),
  body('notes')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters'),
];

// Routes
router.post('/upload', protect, upload.single('file'), uploadFile);
router.get('/favorites', protect, getStarredFiles);
router.get('/calendar', protect, getFilesByDate);

router
  .route('/')
  .get(protect, getFiles);

router
  .route('/:id')
  .get(protect, getFile)
  .put(protect, updateFileValidation, handleValidationErrors, updateFile)
  .delete(protect, deleteFile);

router.get('/:id/download', protect, downloadFile);

module.exports = router;
