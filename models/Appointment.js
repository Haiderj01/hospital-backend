const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient" },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
    date: { type: String, required: true },
    time: { type: String, required: true },
    status: { type: String, default: "Scheduled" }
}, { timestamps: true });

module.exports = mongoose.model("Appointment", appointmentSchema);
