// In-memory store for all models
let dataStore = {
  teacher: [],
  room: [],
  timing: [],
  course: [],
  department: [],
  section: []
};

// POST handler
export const addCollegeData = (req, res) => {
  const { type, data } = req.body;

  if (!type || !data) {
    return res.status(400).json({ message: "type and data fields are required" });
  }

  if (!dataStore[type]) {
    return res.status(400).json({ message: "Invalid model type" });
  }

  dataStore[type].push(data);

  res.json({
    success: true,
    message: `${type} added successfully`,
    data
  });
};

// GET handler
export const getCollegeDetails = (req, res) => {
  res.json({
    success: true,
    data: dataStore
  });
};
