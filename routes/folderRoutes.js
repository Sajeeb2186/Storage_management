const express = require('express');
const router = express.Router();
const {
  getFolders,
  getFolder,
  createFolder,
  updateFolder,
  deleteFolder,
  getStarredFolders,
} = require('../controllers/folderController');
const { protect } = require('../middleware/auth');
const { body } = require('express-validator');
const { handleValidationErrors } = require('../validators/validationHandler');

// Validation rules
const createFolderValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Folder name is required')
    .isLength({ max: 100 })
    .withMessage('Folder name cannot exceed 100 characters'),
  body('parentFolder')
    .optional()
    .isMongoId()
    .withMessage('Invalid parent folder ID'),
  body('color')
    .optional()
    .matches(/^#[0-9A-F]{6}$/i)
    .withMessage('Invalid color format'),
];

const updateFolderValidation = [
  body('name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Folder name cannot be empty')
    .isLength({ max: 100 })
    .withMessage('Folder name cannot exceed 100 characters'),
  body('color')
    .optional()
    .matches(/^#[0-9A-F]{6}$/i)
    .withMessage('Invalid color format'),
  body('isStarred')
    .optional()
    .isBoolean()
    .withMessage('isStarred must be a boolean'),
];

// Routes
router
  .route('/')
  .get(protect, getFolders)
  .post(protect, createFolderValidation, handleValidationErrors, createFolder);

router.get('/starred', protect, getStarredFolders);

router
  .route('/:id')
  .get(protect, getFolder)
  .put(protect, updateFolderValidation, handleValidationErrors, updateFolder)
  .delete(protect, deleteFolder);

module.exports = router;
