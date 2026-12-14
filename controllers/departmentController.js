const DepartmentModel = require("../models/departmentModel");

class DepartmentController {
  // GET
  static async getDepartment(req, res) {
    try {
      const department = await DepartmentModel.getAllDepartments();
      res.status(200).json({
        success: true,
        message: "Department fetched successfully",
        data: department,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error fetched department",
        error: error.message,
      });
    }
  }

  // GET BY DEPARTMENTID
  static async getDepartmentById(req, res) {
    try {
      const { id } = req.params;
      const department = await DepartmentModel.getDepartmentById(id);

      if (!department) {
        return res.status(404).json({
          success: false,
          message: "Department not found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Department fetched successfully",
        data: department,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error fetching department",
        error: error.message,
      });
    }
  }

  // POST
  static async createDepartment(req, res) {
    try {
      const {
        DeptCode,
        DeptName,
        Description,
        Building,
        Email,
        Status,
        FacultyID,
        HeadLecturerID,
      } = req.body;
      const newDepartment = await DepartmentModel.createDepartment(
        DeptCode,
        DeptName,
        Description,
        Building,
        Email,
        Status,
        FacultyID,
        HeadLecturerID,
      );
      res.status(201).json({
        success: true,
        message: "Department created successfully",
        data: newDepartment,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error creating department",
        error: error.message,
      });
    }
  }

  // PUT
  static async updateDepartment(req, res) {
    try {
      const { id } = req.params;
      const {
        DeptCode,
        DeptName,
        Description,
        Building,
        Email,
        Status,
        FacultyID,
        HeadLecturerID,
      } = req.body;
      const updateDepartment = await DepartmentModel.updateDepartment(
        id,
        DeptCode,
        DeptName,
        Description,
        Building,
        Email,
        Status,
        FacultyID,
        HeadLecturerID,
      );
      res.status(200).json({
        success: true,
        message: "Department updated successfully",
        data: updateDepartment,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error updating department",
        error: error.message,
      });
    }
  }

  // DELETE
  static async deleteDepartment(req, res) {
    try {
      const { id } = req.params;
      const result = await DepartmentModel.deleteDepartment(id);
      res.status(200).json({
        success: true,
        message: "Department deleted successfully",
        data: result,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error deleting department",
        error: error.message,
      });
    }
  }
}
module.exports = DepartmentController;
