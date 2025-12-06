const mongoose = require("mongoose")

const hospitalSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    latitude: {
        type: Number,
        default: null
    },
    longitude: {
        type: Number,
        default: null
    },
    phone: {
        type: String,
        default: null
    },
    specialization: [{
        type: String
    }],
    doctors: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctor'
    }]
}, {
    timestamps: true
})

module.exports = mongoose.model("Hospital", hospitalSchema)
