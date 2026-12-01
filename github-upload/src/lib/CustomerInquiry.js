import mongoose from 'mongoose';

export const SERVICE_CATEGORIES = ['Scrap Buying', 'Used Items Buying'];

export const SERVICES_BY_CATEGORY = {
  'Scrap Buying': [
    'Metal Scrap',
    'Copper Scrap',
    'Aluminium Scrap',
    'Battery Scrap',
    'Construction Scrap',
    'Office Scrap',
    'Machinery Scrap',
    'Old Wires & Cables',
  ],
  'Used Items Buying': [
    'Home Furniture',
    'Office Furniture',
    'Old AC',
    'Used Fridges',
    'Used Electronics',
    'Kitchen Appliances',
    'Used Washing Machines',
    'Old Sofas',
  ],
};

export const ALL_SERVICES = Object.values(SERVICES_BY_CATEGORY).flat();

const customerInquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [100, 'Full name cannot exceed 100 characters'],
    },
    phoneNumber: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: [25, 'Phone number cannot exceed 25 characters'],
    },
    serviceCategory: {
      type: String,
      required: [true, 'Service category is required'],
      enum: SERVICE_CATEGORIES,
    },
    specificService: {
      type: String,
      required: [true, 'Specific service is required'],
      enum: ALL_SERVICES,
    },
    itemDescription: {
      type: String,
      required: [true, 'Item description is required'],
      trim: true,
      minlength: [5, 'Item description must be at least 5 characters'],
      maxlength: [1000, 'Item description cannot exceed 1000 characters'],
    },
    quantity: {
      type: String,
      required: [true, 'Approximate quantity is required'],
      trim: true,
      maxlength: [150, 'Quantity cannot exceed 150 characters'],
    },
    condition: {
      type: String,
      required: [true, 'Item condition is required'],
      trim: true,
      maxlength: [100, 'Condition cannot exceed 100 characters'],
    },
    pickupLocation: {
      type: String,
      required: [true, 'Pickup location is required'],
      trim: true,
      minlength: [3, 'Pickup location must be at least 3 characters'],
      maxlength: [300, 'Pickup location cannot exceed 300 characters'],
    },
    additionalMessage: {
      type: String,
      trim: true,
      maxlength: [1000, 'Additional message cannot exceed 1000 characters'],
      default: '',
    },
    language: {
      type: String,
      enum: ['en', 'ur', 'ar'],
      default: 'en',
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'contacted', 'completed'],
      default: 'new',
    },
  },
  {
    collection: 'CustomerInquiries',
    timestamps: true,
  }
);

const CustomerInquiry =
  mongoose.models.CustomerInquiry ||
  mongoose.model('CustomerInquiry', customerInquirySchema);

export default CustomerInquiry;
