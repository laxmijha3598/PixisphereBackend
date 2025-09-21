import mongoose from 'mongoose'

const portfolioItemSchema = new mongoose.Schema(
	{
		partner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
		imageUrl: { type: String, required: true },
		description: { type: String },
		index: { type: Number, default: 0 }
	},
	{ timestamps: true }
)

export const PortfolioItem = mongoose.model('PortfolioItem', portfolioItemSchema)
