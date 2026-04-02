import express from "express";
import path from "path";
import routes from "./routes";

const app = express();
app.use(express.json());
app.use("/api", routes);

app.get("/dashboard", (_req, res) => {
  res.sendFile(path.join(__dirname, "views", "dashboard.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
