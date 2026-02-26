import mongoose, { Schema, Document, Model } from 'mongoose'
import bcrypt from 'bcryptjs'

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId
  name: string
  email: string
  password: string
  role: 'doctor' | 'nurse' | 'admin'
  department: string
  avatarInitial: string
  createdAt: Date
  comparePassword(candidate: string): Promise<boolean>
}

const UserSchema = new Schema<IUser>(
  {
    name:           { type: String, required: true, trim: true },
    email:          { type: String, required: true, unique: true, lowercase: true, trim: true },
    password:       { type: String, required: true, minlength: 6 },
    role:           { type: String, enum: ['doctor', 'nurse', 'admin'], default: 'doctor' },
    department:     { type: String, required: true },
    avatarInitial:  { type: String },
  },
  { timestamps: true }
)

UserSchema.pre<IUser>('save', async function() {
  if (!this.isModified('password')) return
  
  // 密碼加密
  this.password = await bcrypt.hash(this.password, 12)
  
  // 設置頭像初始
  this.avatarInitial = this.name.charAt(0).toUpperCase()
})


UserSchema.methods.comparePassword = async function (candidate: string): Promise<boolean> {
  return bcrypt.compare(candidate, this.password)
}

const User: Model<IUser> =
  mongoose.models.User ?? mongoose.model<IUser>('User', UserSchema)

export default User