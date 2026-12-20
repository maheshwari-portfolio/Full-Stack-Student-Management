const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all students
router.get("/", (req, res) => {
    db.query("SELECT * FROM students", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// GET student by ID
router.get("/:id", (req, res) => {
    const id = req.params.id;

    db.query("SELECT * FROM students WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json(err);
        if (result.length === 0) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json(result[0]);
    });
});

// ADD student
router.post("/", (req, res) => {
    const { name, email, course } = req.body;

    db.query(
        "INSERT INTO students (name, email, course) VALUES (?, ?, ?)",
        [name, email, course],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.status(201).json({
                message: "Student Added Successfully",
                id: result.insertId
            });
        }
    );
});

// UPDATE student
router.put("/:id", (req, res) => {
    const { name, email, course } = req.body;
    const id = req.params.id;

    db.query(
        "UPDATE students SET name = ?, email = ?, course = ? WHERE id = ?",
        [name, email, course, id],
        (err, result) => {
            if (err) return res.status(500).json(err);
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Student not found" });
            }
            res.json({ message: "Student Updated Successfully" });
        }
    );
});

// DELETE student
router.delete("/:id", (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM students WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json(err);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json({ message: "Student Deleted Successfully" });
    });
});

module.exports = router;