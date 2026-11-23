const departmentController = require("../controllers/departmentController");

const router = (app) => {
  app.get("/api/department", departmentController.getDepartment);
  app.get("/api/department/:id", departmentController.getDepartmentById);
  app.post("/api/department", departmentController.createDepartment);
  app.put("/api/department/:id", departmentController.updateDepartment);
  app.delete("/api/department/:id", departmentController.deleteDepartment);
};

module.exports = router;
