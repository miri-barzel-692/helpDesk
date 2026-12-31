import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import mongoConnect from '../dal/mongoConnect.js';
import { createUser, findUsers } from '../dal/repositories/user.repository.js';

const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

await mongoConnect();

const admins = await findUsers({ role: 'admin' });

if (admins.length > 0) {
  console.log('Admin already exists');
} else {

    const password = await bcrypt.hash(ADMIN_PASSWORD, 10);
  await createUser({ name: ADMIN_NAME, email: ADMIN_EMAIL, password, role: 'admin' });
  console.log('Admin created');
}
await mongoose.disconnect();