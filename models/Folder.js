const mongoose = require('mongoose');

const folderSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a folder name'],
      trim: true,
      maxlength: [100, 'Folder name cannot be more than 100 characters'],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    parentFolder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Folder',
      default: null,
    },
    color: {
      type: String,
      default: '#FDB813', // Yellow/orange color from design
    },
    isStarred: {
      type: Boolean,
      default: false,
    },
    path: {
      type: String,
      default: '/',
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
folderSchema.index({ user: 1, parentFolder: 1 });
folderSchema.index({ user: 1, isStarred: 1 });
folderSchema.index({ name: 'text' });

// Pre-save hook to build folder path
folderSchema.pre('save', async function (next) {
  if (this.isNew || this.isModified('parentFolder')) {
    if (!this.parentFolder) {
      this.path = '/';
    } else {
      const parent = await this.constructor.findById(this.parentFolder);
      this.path = parent ? `${parent.path}${parent.name}/` : '/';
    }
  }
  next();
});

module.exports = mongoose.model('Folder', folderSchema);
