const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  ticketNumber: {
    type: Number,
    unique: true
  },
  title: {
    type: String,
    required: [true, 'Please provide a ticket title'],
    trim: true,
    maxlength: [200, 'Title cannot be more than 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    trim: true
  },
  status: {
    type: String,
    enum: ['pending', 'answered', 'closed'],
    default: 'pending'
  },
  tokenNumber: {
    type: String,
    unique: true
  },
  seatNumber: {
    type: String
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Generate ticket number, token number, and seat number before saving
ticketSchema.pre('save', async function(next) {
  if (this.isNew) {
    // Get the count of existing tickets
    const count = await mongoose.model('Ticket').countDocuments();
    this.ticketNumber = count + 1;
    
    // Generate token number (format: TKT-YYYYMMDD-XXXX)
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    this.tokenNumber = `TKT-${dateStr}-${randomNum}`;
    
    // Generate seat number (format: S-XXX)
    const seatNum = Math.floor(100 + Math.random() * 900);
    this.seatNumber = `S-${seatNum}`;
  }
  next();
});

module.exports = mongoose.model('Ticket', ticketSchema);
