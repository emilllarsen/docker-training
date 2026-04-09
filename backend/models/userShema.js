import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        required: true,
        min: 18,
        max: 99
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    }
}, 
{
    timestamps: true,
    toJSON: {
        transform: (doc, pojo) => {
            delete pojo._id;
            delete pojo.__v;
            delete pojo.createdAt;
            delete pojo.updatedAt;
            return pojo;
        }
    }
});

export const User = mongoose.model('User', userSchema);
export default User; 