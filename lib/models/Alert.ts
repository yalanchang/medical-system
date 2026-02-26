import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IAlert extends Document {
  _id: mongoose.Types.ObjectId
  patientId: mongoose.Types.ObjectId
  patientName: string
  message: string
  level: 'critical' | 'warning' | 'info'
  read: boolean
  createdAt: Date
}

const AlertSchema = new Schema<IAlert>(
  {
    patientId:   { type: Schema.Types.ObjectId, ref: 'Patient', required: true },
    patientName: { type: String, required: true },
    message:     { type: String, required: true },
    level:       { type: String, enum: ['critical', 'warning', 'info'], required: true },
    read:        { type: Boolean, default: false },
  },
  { timestamps: true }
)

const Alert: Model<IAlert> =
  mongoose.models.Alert ?? mongoose.model<IAlert>('Alert', AlertSchema)

export default Alert