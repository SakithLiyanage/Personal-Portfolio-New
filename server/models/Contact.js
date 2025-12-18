import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: 100
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },
  subject: {
    type: String,
    trim: true,
    maxlength: 200,
    default: 'No Subject'
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    maxlength: 5000
  },
  isRead: {
    type: Boolean,
    default: false
  },
  isReplied: {
    type: Boolean,
    default: false
  },
  repliedAt: {
    type: Date
  }
}, {
  timestamps: true
});

export default mongoose.model('Contact', contactSchema);
