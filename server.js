const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// GET semua produk
app.get("/api/products", (req, res) => {
    db.query("SELECT * FROM products", (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json(results);
    });
});

// POST tambah produk
app.post("/api/products", (req, res) => {

    const name = req.body.name;
    const price = req.body.price;
    const stock = req.body.stock;
    const category = req.body.category;

    if (!name || !price || !stock || !category) {
        return res.status(400).json({
            success: false,
            message: "Semua field harus diisi"
        });
    }

    const sql =
        "INSERT INTO products (name, price, stock, category) VALUES (?, ?, ?, ?)";

    db.query(
        sql,
        [name, price, stock, category],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            res.status(201).json({
                success: true,
                message: "Produk berhasil ditambahkan",
                id: result.insertId
            });
        }
    );
});

// PUT update produk
app.put("/api/products/:id", (req, res) => {

    const id = req.params.id;
    const price = req.body.price;
    const stock = req.body.stock;

    const sql =
        "UPDATE products SET price=?, stock=? WHERE id=?";

    db.query(
        sql,
        [price, stock, id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            res.json({
                success: true,
                message: "Produk berhasil diupdate"
            });
        }
    );
});

// DELETE produk
app.delete("/api/products/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM products WHERE id=?",
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            res.json({
                success: true,
                message: "Produk berhasil dihapus"
            });
        }
    );
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});