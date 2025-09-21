import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const roles = ['client', 'partner', 'admin']

const userSchema = new mongoose.Schema(
	{
		email: { type: String, required: true, unique: true, lowercase: true, index: true },
		password: { type: String, required: true, minlength: 6 },
		name: { type: String, required: true },
		phone: { type: String },
		role: { type: String, enum: roles, required: true },
		otpCode: { type: String },
		otpExpiresAt: { type: Date }
	},
	{ timestamps: true }
)

userSchema.pre('save', async function (next) {
	if (!this.isModified('password')) return next()
	const salt = await bcrypt.genSalt(10)
	this.password = await bcrypt.hash(this.password, salt)
	next()
})

userSchema.methods.comparePassword = async function (candidate) {
	return bcrypt.compare(candidate, this.password)
}

export const User = mongoose.model('User', userSchema)
export const userRoles = roles
