import express from "express";
import "dotenv/config";
const app = express();
const PORT = process.env.PORT || 5000;
// Middleware
app.use(express.json());
// Health check route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "TaskFlow API is running!",
    });
});
// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
