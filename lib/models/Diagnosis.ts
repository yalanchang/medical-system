import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IDiagnosis extends Document {
  _id: mongoose.Types.ObjectId
  patientId: mongoose.Types.ObjectId
  patientName: string
  imagingType: 'chest_xray' | 'ct_scan' | 'mri' | 'ultrasound'
  imageDescription: string
  clinicalNotes?: string
  status: 'pending' | 'analyzing' | 'completed' | 'failed'
  findings: {
    id: string
    tag: string
    description: string
    confidence: number
  }[]
  overallRisk: number
  overallRiskLabel: string
  recommendation: string
  createdBy: mongoose.Types.ObjectId
  createdAt: Date
}

const FindingSchema = new Schema({
  id:          { type: String },
  tag:         { type: String },
  description: { type: String },
  confidence:  { type: Number },
}, { _id: false })

const DiagnosisSchema = new Schema<IDiagnosis>(
  {
    patientId:        { type: Schema.Types.ObjectId, ref: 'Patient', required: true },
    patientName:      { type: String, required: true },
    imagingType:      { type: String, enum: ['chest_xray', 'ct_scan', 'mri', 'ultrasound'], required: true },
    imageDescription: { type: String, required: true },
    clinicalNotes:    { type: String },
    status:           { type: String, enum: ['pending', 'analyzing', 'completed', 'failed'], default: 'pending' },
    findings:         { type: [FindingSchema], default: [] },
    overallRisk:      { type: Number, default: 0 },
    overallRiskLabel: { type: String, default: '' },
    recommendation:   { type: String, default: '' },
    createdBy:        { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
)

const Diagnosis: Model<IDiagnosis> =
  mongoose.models.Diagnosis ?? mongoose.model<IDiagnosis>('Diagnosis', DiagnosisSchema)

export default Diagnosis