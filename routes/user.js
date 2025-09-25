const router = require("express").Router();
const User = require("../models/User"); // Assuming models are in the parent directory

// 🚩 CORRECTION: Use './verifyToken' to import middleware from the same 'routes' folder
const {
    verifyTokenAndAuthorization,
    verifyTokenAndAdmin
} = require("./verifyToken");


// ------------------------------------
// UPDATE User (Requires Authorization: Owner or Admin)
// PUT /api/users/:id
// ------------------------------------
router.put("/:id", verifyTokenAndAuthorization, async(req, res) => {
    // In a real app, you would hash the password if it's being updated
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id, { $set: req.body }, { new: true } // Return the updated document
        );
        res.status(200).json(updatedUser);
    } catch (err) {
        res.status(500).json(err);
    }
});


// ------------------------------------
// DELETE User (Requires Admin)
// DELETE /api/users/:id
// ------------------------------------
router.delete("/:id", verifyTokenAndAdmin, async(req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.status(200).json("User has been deleted...");
    } catch (err) {
        res.status(500).json(err);
    }
});


// ------------------------------------
// GET ALL Users (Requires Admin)
// GET /api/users
// ------------------------------------
router.get("/", verifyTokenAndAdmin, async(req, res) => {
    try {
        const users = await User.find();
        // Respond with the list of users
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json(err);
    }
});


module.exports = router;