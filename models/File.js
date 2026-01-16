const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a file name'],
      trim: true,
    },
    originalName: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['image', 'pdf', 'document', 'link', 'other'],
      required: true,
    },
    mimeType: {
      type: String,
      required: true,
    },
    size: {
      type: Number,
      required: true, // in bytes
    },
    path: {
      type: String,
      required: true, // File path on server
    },
    url: {
      type: String, // For links
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    folder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Folder',
      default: null,
    },
    isStarred: {
      type: Boolean,
      default: false,
    },
    thumbnail: {
      type: String, // Thumbnail path for images
    },
    sharedWith: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    isPublic: {
      type: Boolean,
      default: false,
    },
    tags: [String],
    notes: {
      type: String,
      maxlength: [500, 'Notes cannot be more than 500 characters'],
    },
    dateScheduled: {
      type: Date, // For calendar integration
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for faster queries
fileSchema.index({ user: 1, folder: 1 });
fileSchema.index({ user: 1, type: 1 });
fileSchema.index({ user: 1, isStarred: 1 });
fileSchema.index({ user: 1, dateScheduled: 1 });
fileSchema.index({ name: 'text', notes: 'text' });

// Virtual for file icon based on type
fileSchema.virtual('icon').get(function () {
  const iconMap = {
    image: '🖼️',
    pdf: '📄',
    document: '📝',
    link: '🔗',
    other: '📎',
  };
  return iconMap[this.type] || '📎';
});

module.exports = mongoose.model('File', fileSchema);
