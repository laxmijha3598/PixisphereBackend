import mongoose from 'mongoose'

const partnerProfileSchema = new mongoose.Schema(
	{
		user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
		status: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
		services: [{ type: String }],
		categories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Category' }],
		city: { type: String, index: true },
		bio: { type: String },
		documents: {
			aadharNumber: { type: String },
			other: { type: String }
		},
		samplePortfolioUrls: [{ type: String }],
		featured: { type: Boolean, default: false }
	},
	{ timestamps: true }
)

export const PartnerProfile = mongoose.model('PartnerProfile', partnerProfileSchema)
