import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['employee', 'technician', 'admin'], default: 'employee' },
  phone: { type: String, trim: true },
  avatar: { type: String },
});

const User = mongoose.model('User', userSchema);

export default User;