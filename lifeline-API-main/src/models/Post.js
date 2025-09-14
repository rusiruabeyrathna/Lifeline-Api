import mongoose from 'mongoose'

const PostSchema = new mongoose.Schema(
    {
        message: { type: String, required: true, trim: true },
        date: { type: String, required: true }, // YYYY-MM-DD
        time: { type: String, required: true },
    },
    { versionKey: false, timestamps: true }
)

export default mongoose.models.Post || mongoose.model('Post', PostSchema)


