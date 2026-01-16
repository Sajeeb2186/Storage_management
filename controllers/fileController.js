const File = require('../models/File');
const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/responseFormatter');
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

// Helper function to determine file type
const getFileType = (mimeType) => {
  if (mimeType.startsWith('image/')) return 'image';
  if (mimeType === 'application/pdf') return 'pdf';
  if (
    mimeType.includes('document') ||
    mimeType.includes('text') ||
    mimeType.includes('sheet')
  )
    return 'document';
  return 'other';
};

// Helper function to create thumbnail for images
const createThumbnail = async (filePath, thumbnailPath) => {
  try {
    await sharp(filePath).resize(200, 200, { fit: 'cover' }).toFile(thumbnailPath);
    return thumbnailPath;
  } catch (error) {
    console.error('Thumbnail creation error:', error);
    return null;
  }
};

// @desc    Upload file
// @route   POST /api/files/upload
// @access  Private
exports.uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return errorResponse(res, 400, 'Please upload a file');
    }
    
    const { folder, notes, tags, dateScheduled } = req.body;
    const fileType = getFileType(req.file.mimetype);
    
    // Check storage limit
    const user = await User.findById(req.user._id);
    if (user.storageUsed + req.file.size > user.storageLimit) {
      // Delete uploaded file
      fs.unlinkSync(req.file.path);
      return errorResponse(res, 400, 'Storage limit exceeded');
    }
    
    // Create thumbnail for images
    let thumbnail = null;
    if (fileType === 'image') {
      const thumbnailFilename = `thumb_${req.file.filename}`;
      const thumbnailPath = path.join(
        __dirname,
        '../uploads/thumbnails',
        thumbnailFilename
      );
      thumbnail = await createThumbnail(req.file.path, thumbnailPath);
      if (thumbnail) {
        thumbnail = `/uploads/thumbnails/${thumbnailFilename}`;
      }
    }
    
    const file = await File.create({
      name: req.file.originalname,
      originalName: req.file.originalname,
      type: fileType,
      mimeType: req.file.mimetype,
      size: req.file.size,
      path: req.file.path,
      folder: folder || null,
      user: req.user._id,
      thumbnail,
      notes,
      tags: tags ? JSON.parse(tags) : [],
      dateScheduled,
    });
    
    // Update user storage
    user.storageUsed += req.file.size;
    await user.save();
    
    successResponse(res, 201, file, 'File uploaded successfully');
  } catch (error) {
    console.error(error);
    // Clean up file if error occurs
    if (req.file && req.file.path) {
      fs.unlinkSync(req.file.path);
    }
    errorResponse(res, 500, error.message);
  }
};

// @desc    Get all files
// @route   GET /api/files
// @access  Private
exports.getFiles = async (req, res) => {
  try {
    const { folder, type, search, page = 1, limit = 20 } = req.query;
    
    let query = { user: req.user._id };
    
    if (folder) {
      query.folder = folder === 'root' ? null : folder;
    }
    
    if (type) {
      query.type = type;
    }
    
    if (search) {
      query.$text = { $search: search };
    }
    
    const files = await File.find(query)
      .populate('folder', 'name')
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const count = await File.countDocuments(query);
    
    res.status(200).json({
      success: true,
      message: 'Files retrieved successfully',
      data: files,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: count,
        pages: Math.ceil(count / limit),
      }
    });
  } catch (error) {
    console.error(error);
    errorResponse(res, 500, error.message);
  }
};

// @desc    Get single file
// @route   GET /api/files/:id
// @access  Private
exports.getFile = async (req, res) => {
  try {
    const file = await File.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate('folder', 'name');
    
    if (!file) {
      return errorResponse(res, 404, 'File not found');
    }
    
    successResponse(res, 200, file, 'File retrieved successfully');
  } catch (error) {
    console.error(error);
    errorResponse(res, 500, error.message);
  }
};

// @desc    Download file
// @route    GET /api/files/:id/download
// @access  Private
exports.downloadFile = async (req, res) => {
  try {
    const file = await File.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    
    if (!file) {
      return errorResponse(res, 404, 'File not found');
    }
    
    if (!fs.existsSync(file.path)) {
      return errorResponse(res, 404, 'File not found on server');
    }
    
    res.download(file.path, file.originalName);
  } catch (error) {
    console.error(error);
    errorResponse(res, 500, error.message);
  }
};

// @desc    Update file
// @route   PUT /api/files/:id
// @access  Private
exports.updateFile = async (req, res) => {
  try {
    const { name, isStarred, notes, tags, folder, dateScheduled } = req.body;
    
    const file = await File.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    
    if (!file) {
      return errorResponse(res, 404, 'File not found');
    }
    
    if (name) file.name = name;
    if (typeof isStarred !== 'undefined') file.isStarred = isStarred;
    if (notes !== undefined) file.notes = notes;
    if (tags) file.tags = tags;
    if (folder !== undefined) file.folder = folder || null;
    if (dateScheduled !== undefined) file.dateScheduled = dateScheduled;
    
    await file.save();
    
    successResponse(res, 200, file, 'File updated successfully');
  } catch (error) {
    console.error(error);
    errorResponse(res, 500, error.message);
  }
};

// @desc    Delete file
// @route   DELETE /api/files/:id
// @access  Private
exports.deleteFile = async (req, res) => {
  try {
    const file = await File.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    
    if (!file) {
      return errorResponse(res, 404, 'File not found');
    }
    
    // Delete file from filesystem
    if (fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }
    
    // Delete thumbnail if exists
    if (file.thumbnail) {
      const thumbnailPath = path.join(__dirname, '..', file.thumbnail);
      if (fs.existsSync(thumbnailPath)) {
        fs.unlinkSync(thumbnailPath);
      }
    }
    
    // Update user storage
    const user = await User.findById(req.user._id);
    user.storageUsed = Math.max(0, user.storageUsed - file.size);
    await user.save();
    
    await file.deleteOne();
    
    successResponse(res, 200, {}, 'File deleted successfully');
  } catch (error) {
    console.error(error);
    errorResponse(res, 500, error.message);
  }
};

// @desc    Get starred files
// @route   GET /api/files/favorites
// @access  Private
exports.getStarredFiles = async (req, res) => {
  try {
    const files = await File.find({
      user: req.user._id,
      isStarred: true,
    })
      .populate('folder', 'name')
      .sort('-updatedAt');
    
    successResponse(res, 200, files, 'Starred files retrieved successfully');
  } catch (error) {
    console.error(error);
    errorResponse(res, 500, error.message);
  }
};

// @desc    Get files by date (for calendar)
// @route   GET /api/files/calendar
// @access  Private
exports.getFilesByDate = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    let query = {
      user: req.user._id,
      dateScheduled: { $exists: true, $ne: null },
    };
    
    if (startDate && endDate) {
      query.dateScheduled = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }
    
    const files = await File.find(query)
      .populate('folder', 'name')
      .sort('dateScheduled');
    
    successResponse(res, 200, files, 'Calendar files retrieved successfully');
  } catch (error) {
    console.error(error);
    errorResponse(res, error.message, 500);
  }
};
