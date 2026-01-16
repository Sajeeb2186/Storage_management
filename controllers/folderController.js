const Folder = require('../models/Folder');
const File = require('../models/File');
const { successResponse, errorResponse } = require('../utils/responseFormatter');

// @desc    Get all folders
// @route   GET /api/folders
// @access  Private
exports.getFolders = async (req, res) => {
  try {
    const { parentFolder, search } = req.query;
    
    let query = { user: req.user._id };
    
    // Filter by parent folder
    if (parentFolder) {
      query.parentFolder = parentFolder === 'root' ? null : parentFolder;
    }
    
    // Search functionality
    if (search) {
      query.$text = { $search: search };
    }
    
    const folders = await Folder.find(query)
      .populate('parentFolder', 'name')
      .sort('-createdAt');
    
    successResponse(res, 200, folders, 'Folders retrieved successfully');
  } catch (error) {
    console.error(error);
    errorResponse(res, 500, error.message);
  }
};

// @desc    Get single folder with contents
// @route   GET /api/folders/:id
// @access  Private
exports.getFolder = async (req, res) => {
  try {
    const folder = await Folder.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate('parentFolder', 'name');
    
    if (!folder) {
      return errorResponse(res, 404, 'Folder not found');
    }
    
    // Get subfolders
    const subfolders = await Folder.find({
      parentFolder: folder._id,
      user: req.user._id,
    }).sort('name');
    
    // Get files in this folder
    const files = await File.find({
      folder: folder._id,
      user: req.user._id,
    }).sort('-createdAt');
    
    successResponse(
      res,
      200,
      {
        folder,
        subfolders,
        files,
      },
      'Folder retrieved successfully'
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, 500, error.message);
  }
};

// @desc    Create folder
// @route   POST /api/folders
// @access  Private
exports.createFolder = async (req, res) => {
  try {
    const { name, parentFolder, color } = req.body;
    
    // Check if folder with same name exists in same parent
    const existingFolder = await Folder.findOne({
      name,
      parentFolder: parentFolder || null,
      user: req.user._id,
    });
    
    if (existingFolder) {
      return errorResponse(
        res,
        400,
        'A folder with this name already exists in this location'
      );
    }
    
    const folder = await Folder.create({
      name,
      parentFolder: parentFolder || null,
      color: color || '#FDB813',
      user: req.user._id,
    });
    
    successResponse(res, 201, folder, 'Folder created successfully');
  } catch (error) {
    console.error(error);
    errorResponse(res, 500, error.message);
  }
};

// @desc    Update folder
// @route   PUT /api/folders/:id
// @access  Private
exports.updateFolder = async (req, res) => {
  try {
    const { name, color, isStarred } = req.body;
    
    const folder = await Folder.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    
    if (!folder) {
      return errorResponse(res, 404, 'Folder not found');
    }
    
    if (name) folder.name = name;
    if (color) folder.color = color;
    if (typeof isStarred !== 'undefined') folder.isStarred = isStarred;
    
    await folder.save();
    
    successResponse(res, 200, folder, 'Folder updated successfully');
  } catch (error) {
    console.error(error);
    errorResponse(res, 500, error.message);
  }
};

// @desc    Delete folder
// @route   DELETE /api/folders/:id
// @access  Private
exports.deleteFolder = async (req, res) => {
  try {
    const folder = await Folder.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    
    if (!folder) {
      return errorResponse(res, 404, 'Folder not found');
    }
    
    // Check if folder has subfolders or files
    const hasSubfolders = await Folder.exists({
      parentFolder: folder._id,
    });
    
    const hasFiles = await File.exists({
      folder: folder._id,
    });
    
    if (hasSubfolders || hasFiles) {
      return errorResponse(
        res,
        400,
        'Cannot delete folder with contents. Please delete all files and subfolders first.'
      );
    }
    
    await folder.deleteOne();
    
    successResponse(res, 200, {}, 'Folder deleted successfully');
  } catch (error) {
    console.error(error);
    errorResponse(res, 500, error.message);
  }
};

// @desc    Get starred folders
// @route   GET /api/folders/starred
// @access  Private
exports.getStarredFolders = async (req, res) => {
  try {
    const folders = await Folder.find({
      user: req.user._id,
      isStarred: true,
    }).sort('-updatedAt');
    
    successResponse(res, 200, folders, 'Starred folders retrieved successfully');
  } catch (error) {
    console.error(error);
    errorResponse(res, 500, error.message);
  }
};
