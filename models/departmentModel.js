const { db } = require("../utils/helper");
class DepartmentModel {
  // Get all Departments
  static async getAllDepartments() {
    const [rows] = await db.query("SELECT * FROM department");
    return rows;
  }

  // Get a single Departments by id.
  static async getDepartmentById(departmentId) {
    const [rows] = await db.query(
      "SELECT * FROM department WHERE id = DepartmentID",
      [departmentId],
    );
    return rows[0] || null;
  }

  // Create a new Department
  static async createDepartment(DeptCode, Description) {
    const [result] = await db.query(
      "INSERT INTO department (DeptCode,Description) VALUES (?, ?)",
      [DeptCode, Description],
    );
    // Return the new category
    return { id: result.insertId, DeptCode, Description };
  }

  //Update an existing department by ID
  static async updateDepartment(id, DeptCode, Description) {
    const [reslut] = await db.query(
      "UPDATE department SET  DeptCode = ?, Description = ? , WHERE id = ?",
      [DeptCode, Description, id],
    );
    return reslut.affecttedRows > 0; // true if update, flase if not
  }

  // Delete a department by Id
  static async deleteDepartment(id) {
    const [result] = await db.query(
      "DELETE FROM department WHERE DepartmentID = ?",
      [id],
    );
    return result.affecttedRows > 0; // true if delete, flash if not
  }
}

module.exports = DepartmentModel;
