import mongoose from 'mongoose';

const medicalRecordSchema = new mongoose.Schema(
  {
    Patient: {
      type: mongoose.Schema.ObjectId,
      ref: 'Patient',
    },
    diagonsis: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const MedicalRecord = mongoose.model(
  'MedicalRecord',
  medicalRecordSchema
);
