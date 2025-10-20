import mongoose from 'mongoose'

export interface IUser extends mongoose.Document {
  email: string
  passwordHash: string
  firstName?: string
  lastName?: string
  dob?: string
  phone?: string
  location?: string
  countryCode?: string
}

const UserSchema = new mongoose.Schema<IUser>({
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String, required: true },
  firstName: { type: String },
  lastName: { type: String },
  dob: { type: String },
  phone: { type: String },
  location: { type: String },
  countryCode: { type: String },
})

export const User = mongoose.model<IUser>('User', UserSchema)
