import mongoose from 'mongoose';

const plantSchema = new mongoose.Schema(
	{
		name: { type: String, required: true, trim: true },
		species: { type: String, required: true, trim: true },
		swapped: { type: Boolean, default: false },
		lightNeeds: { type: String, enum: ['low', 'medium', 'bright'], required: true }
	},
	{
		toJSON: {
			virtuals: true,
			transform(_doc, ret) {
				ret.id = ret._id.toString();
				delete ret._id;
				delete ret.__v;
				return ret;
			}
		}
	}
);

const Plant = mongoose.model('Plant', plantSchema);

export default Plant;
