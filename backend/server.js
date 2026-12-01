require("dotenv").config({
  path: __dirname + "/.env",
});

const express = require("express");
const cors = require("cors");
const supabase = require("./supabase");

const app = express();

app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 5001;

app.get("/api/tasks", async (req, res) => {
  console.log("GET /api/tasks terpanggil");
  const { data, error } = await supabase
    .from("Tasks")
    .select("*")
    .order("id", { ascending: true });

  console.log("Supabase error:", error);
  console.log("Supabase data:", data);

  if (error) {
    return res.status(500).json({
      message: error.message,
    });
  }

  res.json(data);
});

app.post("/api/tasks", async (req, res) => {
  const { title, priority } = req.body;

  const { data, error } = await supabase
    .from("Tasks")
    .insert([
      {
        title,
        priority,
        status: "Todo",
      },
    ])
    .select()
    .single();

  if (error) {
    return res.status(500).json({
      message: error.message,
    });
  }

  res.status(201).json(data);
});

app.delete("/api/tasks/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { data, error } = await supabase
    .from("Tasks")
    .delete()
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return res.status(500).json({
      message: error.message,
    });
  }

  res.json({
    message: "Task berhasil dihapus",
    task: data,
  });
});

app.put("/api/tasks/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;

  const { data, error } = await supabase
    .from("Tasks")
    .update({ status })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return res.status(404).json({
      message: "Task tidak ditemukan",
    });
  }

  res.json({
    message: "Status berhasil diperbarui",
    task: data,
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
  console.log("setelah app.listen");
});
