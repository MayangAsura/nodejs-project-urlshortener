import mongoose from 'mongoose'

const UrlSchema = new mongoose.Schema([
    {
        original_url: {
            type: String,
            required: true
        },
        short_url: {
            type: String,
            required: false
        }
    }
])

export default mongoose.model('Url', UrlSchema)