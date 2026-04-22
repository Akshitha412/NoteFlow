const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
  },
  {
    timestamps: true, // auto-creates createdAt and updatedAt
  }
);

// Index for search performance
noteSchema.index({ title: 'text' });

module.exports = mongoose.model('Note', noteSchema);
