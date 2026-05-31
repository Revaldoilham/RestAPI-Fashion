const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "fashion_store_db"
});

db.connect((err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("Database berhasil terkoneksi");
});

module.exports = db;