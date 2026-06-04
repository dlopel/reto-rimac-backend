import mysql from "mysql2/promise";

export const pePool = mysql.createPool({
  host: process.env.DB_PE_HOST || "localhost",
  port: process.env.DB_PE_PORT ? Number(process.env.DB_PE_PORT) : 3306,
  user: process.env.DB_PE_USER || "root",
  password: process.env.DB_PE_PASS || "",
  database: process.env.DB_PE_NAME || "db-pe",
});

export const clPool = mysql.createPool({
  host: process.env.DB_CL_HOST || "localhost",
  port: process.env.DB_CL_PORT ? Number(process.env.DB_CL_PORT) : 3306,
  user: process.env.DB_CL_USER || "root",
  password: process.env.DB_CL_PASS || "",
  database: process.env.DB_CL_NAME || "db-cl",
});
