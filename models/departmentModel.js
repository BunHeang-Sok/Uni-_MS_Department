const { db } = require("../utils/helper");
class DepartmentModel {
  // Get all Departments
  static async getAllDepartments() {
    const [rows] = await db.query("SELECT * FROM department");
    return rows;
  }

  // Get a single Departments by id.
  static async getDepartmentById(DepartmentID) {
    const [rows] = await db.query(
      "SELECT * FROM department WHERE DepartmentID = ?",
      [DepartmentID],
    );
    return rows[0] || null;
  }

  // Create a new Department
  static async createDepartment(
    DeptCode,
    DeptName,
    Description,
    Building,
    Email,
    Status,
    FacultyID,
    HeadLecturerID,
  ) {
    const [result] = await db.query(
      "INSERT INTO department (DeptCode, DeptName, Description, Building, Email, Status, FacultyID, HeadLecturerID) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [
        DeptCode,
        DeptName,
        Description,
        Building,
        Email,
        Status,
        FacultyID,
        HeadLecturerID ?? null,
      ],
    );
    // Return the new department
    return {
      DepartmentID: result.insertId,
      DeptCode,
      DeptName,
      Description,
      Building,
      Email,
      Status,
      FacultyID,
      HeadLecturerID,
    };
  }

  //Update an existing department by ID
  static async updateDepartment(
    id,
    DeptCode,
    DeptName,
    Description,
    Building,
    Email,
    Status,
    FacultyID,
    HeadLecturerID,
  ) {
    const [result] = await db.query(
      "UPDATE department SET  DeptCode = ?, DeptName = ?,  Description = ? , Building = ?, Email = ?, Status = ?, FacultyID = ?, HeadLecturerID = ?  WHERE DepartmentID = ?",

      [
        DeptCode,
        DeptName,
        Description,
        Building,
        Email,
        Status,
        FacultyID,
        (HeadLecturerID = null),
        id,
      ],
    );
    return result.affectedRows > 0; // true if update, flase if not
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
