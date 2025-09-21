import mongoose from 'mongoose'

const inquirySchema = new mongoose.Schema(
	{
		client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
		category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
		date: { type: Date, required: true },
		budget: { type: Number },
		city: { type: String, index: true },
		referenceImageUrl: { type: String },
		assignedPartners: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
		status: { type: String, enum: ['new', 'responded', 'booked', 'closed'], default: 'new' }
	},
	{ timestamps: true }
)

export const Inquiry = mongoose.model('Inquiry', inquirySchema)
