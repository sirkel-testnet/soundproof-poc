// File: server.js

const express = require('express');
const snarkjs = require('snarkjs');
const fs = require('fs');

const app = express();
const port = 3000;
const cors = require('cors');
// Middleware untuk mengizinkan server menerima data JSON
app.use(cors());
app.use(express.json());

// Endpoint utama untuk verifikasi proof
app.post('/verify-proof', async (req, res) => {
    try {
        // Ambil proof dan publicSignals dari body request yang dikirim frontend
        const { proof, publicSignals } = req.body;

        // Periksa apakah data yang dibutuhkan ada
        if (!proof || !publicSignals) {
            return res.status(400).json({ error: "Proof and publicSignals are required." });
        }

        // Baca verification_key.json
        const vkey = JSON.parse(fs.readFileSync("verification_key.json"));

        // Lakukan verifikasi menggunakan snarkjs
        const isValid = await snarkjs.groth16.verify(vkey, publicSignals, proof);

        // Kirim kembali hasilnya dalam format JSON
        if (isValid) {
            console.log("Verification successful!");
            res.json({ isValid: true, message: "Proof verified successfully!" });
        } else {
            console.log("Verification failed.");
            res.json({ isValid: false, message: "Invalid proof." });
        }
    } catch (error) {
        console.error("Error during verification:", error);
        res.status(500).json({ error: "Internal server error." });
    }
});

// Jalankan server di port 3000
app.listen(port, () => {
    console.log(`Verification server listening at http://localhost:${port}`);
});