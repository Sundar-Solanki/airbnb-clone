const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true
  },
  contactNo: {
    type: String
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  userType: {
    type: String,
    required: true,
    enum: ['guest', 'host'],
    default: 'guest'
  },
  favouriteHomes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Home'
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
