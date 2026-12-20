import mongoose, {Schema} from 'mongoose';

const seatSchema = new Schema(
    {
        event: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Event',
            required: true
        },
        seatNumber: {
            type: String,
            required: true,
            trim: true,         
        },
        category: {
            type: String,
            enum: ["gold", "silver", "platinum"],
            default: "silver",  
        },
        status: {
            type: String,
            enum: ['AVAILABLE', 'LOCKED', 'BOOKED'],
            default: 'AVAILABLE',
        },
        lockedUntil: {
            type: Date,
            default: null
        },
        bookedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null
        }
    },
    {
        timestamps: true
    }
)

export const Seat = mongoose.model("Seat", seatSchema);