import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IPatient extends Document {
  _id: mongoose.Types.ObjectId
  patientId: string
  name: string
  age: number
  gender: '男' | '女'
  department: string
  status: 'critical' | 'warning' | 'stable'
  riskScore: number
  diagnosis?: string
  phone?: string
  bloodType?: string
  admittedAt: Date
  lastSeen: Date
  vitals: {
    time: string
    heartRate: number
    systolic: number
    diastolic: number
    oxygen: number
    temperature: number
  }[]
  createdBy: mongoose.Types.ObjectId
}

const VitalSchema = new Schema({
  time:        { type: String },
  heartRate:   { type: Number },
  systolic:    { type: Number },
  diastolic:   { type: Number },
  oxygen:      { type: Number },
  temperature: { type: Number },
}, { _id: false })

const PatientSchema = new Schema<IPatient>(
  {
    patientId:   { type: String, unique: true },
    name:        { type: String, required: true },
    age:         { type: Number, required: true },
    gender:      { type: String, enum: ['男', '女'], required: true },
    department:  { type: String, required: true },
    status:      { type: String, enum: ['critical', 'warning', 'stable'], default: 'stable' },
    riskScore:   { type: Number, default: 0, min: 0, max: 100 },
    diagnosis:   { type: String },
    phone:       { type: String },
    bloodType:   { type: String },
    admittedAt:  { type: Date, default: Date.now },
    lastSeen:    { type: Date, default: Date.now },
    vitals:      { type: [VitalSchema], default: [] },
    createdBy:   { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
)

PatientSchema.pre('save', async function() {
  if (!this.patientId) {
    const count = await mongoose.models.Patient.countDocuments()
    this.patientId = `P-${String(count + 1).padStart(5, '0')}`
  }
})

const Patient: Model<IPatient> =
  mongoose.models.Patient ?? mongoose.model<IPatient>('Patient', PatientSchema)

export default Patient