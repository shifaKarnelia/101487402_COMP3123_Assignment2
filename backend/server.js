import express from "express";
import cors from "cors";
import userRoutes from "./routes/user.routes.js";
import employeeRoutes from "./routes/employees.routes.js";

const app = express();
const PORT = 5000;


app.use(cors());
app.use(express.json());


app.use("/api/v1/user", userRoutes);
app.use("/api/v1/emp", employeeRoutes);

app.get("/", (req, res) => res.send("Server running"));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});
