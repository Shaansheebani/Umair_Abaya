const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  firmName: {
    type: String,
    required: true,
  },
  contactName: {
    type: String,

  },
  contactType: {
    type: String,
  },
  mobile1: {
    type: String,
    validate: {
      validator: function (v) {
        return /^\d{10}$/.test(v); // Validate that it's exactly 10 digits
      },
      message: props => `${props.value} is not a valid mobile number!`
    }
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order"
  },
  mobile2: {
    type: String,
    validate: {
      validator: function (v) {
        return /^\d{10}$/.test(v);
      },
      message: props => `${props.value} is not a valid mobile number!`
    }
  },
  whatsapp: {
    type: String,
    validate: {
      validator: function (v) {
        return /^\d{10}$/.test(v); // Optional, validate if provided
      },
      message: props => `${props.value} is not a valid WhatsApp number!`
    }
  },
  email: {
    type: String,
    required: true,
    validate: {
      validator: function (v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); // Basic email validation
      },
      message: props => `${props.value} is not a valid email!`
    }
  },
  state: {
    type: String,

  },
  pincode: {
    type: String

  },
  city: {
    type: String,

  },
  address: {
    type: String,

  },

  userType: {
    type: String,
    enum: ["Vendor", "pending_vendor", "Casual"],
    default: "Casual",
  },
  isApproved: {
    type: Boolean,
    default: false,
  },

  password: {
    type: String,
    required: true,
    minlength: [8, "Password must be at least 8 characters long"],
    validate: {
      validator: function (v) {
        return /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(v);
      },
      message:"Password must contain at least one letter and one number",
    },
  },

  discount: {
    type: Number,

  },
  limit: {
    type: Number,

  },
  gstNumber: {
    type: String,
    uppercase: true,
    default: null,
    validate: {
      validator: function (v) {
        if (!v) return true;
        return /^([0-9]{2})([A-Z]{5})([0-9]{4})([A-Z]{1})([1-9A-Z]{1})Z([0-9A-Z]{1})$/.test(v);
      },
      message: props => `${props.value} is not a valid GST number!`
    }
  },
}, { timestamps: true });

const Registration = mongoose.model('Registration', registrationSchema);

module.exports = Registration;