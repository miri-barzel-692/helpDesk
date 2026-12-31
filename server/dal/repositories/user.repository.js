import User from '../models/user.model.js';

export const createUser = (data) => User.create(data);

export const findUsers = (filter = {}) => User.find(filter);

export const findUserById = (id) => User.findById(id);

export const findUserByEmail = (email) => User.findOne({ email }).select('+password');

export const updateUser = (id, data) =>
  User.findByIdAndUpdate(id, data, { returnDocument: 'after', runValidators: true });

export const deleteUser = (id) => User.findByIdAndDelete(id);