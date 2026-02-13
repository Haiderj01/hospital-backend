const express = require("express");
const { body, validationResult } = require("express-validator");
const Appointment = require("../models/Appointment");

const router = express.Router();

// CREATE Appointment
router.post("/",
[
    body("patient").notEmpty().withMessage("Patient ID is required"),
    body("doctor").notEmpty().withMessage("Doctor ID is required"),
    body("date").notEmpty().withMessage("Date is required"),
    body("time").notEmpty().withMessage("Time is required")
],
async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json(errors.array());
        }

        const appointment = new Appointment(req.body);
        await appointment.save();

        res.status(201).json(appointment);
    } catch (err) {
        next(err);
    }
});

// GET All Appointments (Populate patient & doctor)
router.get("/", async (req, res, next) => {
    try {
        const appointments = await Appointment.find()
            .populate("patient")
            .populate({
                path: "doctor",
                populate: { path: "department" }
            });

        res.json(appointments);
    } catch (err) {
        next(err);
    }
});

// UPDATE Appointment Status
router.put("/:id", async (req, res, next) => {
    try {
        const updated = await Appointment.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );

        res.json(updated);
    } catch (err) {
        next(err);
    }
});

// DELETE Appointment
router.delete("/:id", async (req, res, next) => {
    try {
        await Appointment.findByIdAndDelete(req.params.id);
        res.json({ message: "Appointment cancelled successfully" });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
