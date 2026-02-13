const express = require("express");
const { body, validationResult } = require("express-validator");
const Department = require("../models/Department");

const router = express.Router();

// CREATE Department
router.post("/",
[
    body("name").notEmpty().withMessage("Department name is required"),
    body("floor").isInt({ min: 1 }).withMessage("Floor must be a positive number")
],
async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json(errors.array());
        }

        const department = new Department(req.body);
        await department.save();

        res.status(201).json(department);
    } catch (err) {
        next(err);
    }
});

// GET All Departments
router.get("/", async (req, res, next) => {
    try {
        const departments = await Department.find();
        res.json(departments);
    } catch (err) {
        next(err);
    }
});

// DELETE Department
router.delete("/:id", async (req, res, next) => {
    try {
        await Department.findByIdAndDelete(req.params.id);
        res.json({ message: "Department deleted successfully" });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
