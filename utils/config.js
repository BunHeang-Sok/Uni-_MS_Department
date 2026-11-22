module.exports = {
  config: {
    app_name: "Management Department",
    app_version: "1.0",
    db: {
      HOST: process.env.MYSQL_HOST || "localhost",
      USER: process.env.MYSQL_USER || "root",
      PASSWORD: process.env.MYSQL_PASSWORD || "root",
      DATABASE:
        process.env.MYSQL_DATABASE || "university_department_management_system",
      PORT: process.env.MYSQL_PORT || 3305,
    },
  },
};
