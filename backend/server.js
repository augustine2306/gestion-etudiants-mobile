// server.js
const express = require("express");
const cors = require("cors");
const db = require("./db"); // ton fichier db.js avec connexion MySQL
const app = express();

app.use(cors());
app.use(express.json());

// Liste des étudiants
app.get("/etudiants", (req, res) => {
    const sql = `SELECT numEt, nom, note_math, note_phys, (note_math + note_phys)/2 AS moyenne FROM Etudiant`;
    db.query(sql, (err, result) => {
        if(err) throw err;
        res.json(result);
    });
});

// Ajouter étudiant
app.post("/etudiants", (req, res) => {
    const { nom, note_math, note_phys } = req.body;
    const sql = "INSERT INTO Etudiant(nom,note_math,note_phys) VALUES(?,?,?)";
    db.query(sql, [nom, note_math, note_phys], (err, result) => {
        if(err) throw err;
        res.json({ message: "Etudiant ajouté" });
    });
});

// Modifier étudiant
app.put("/etudiants/:id", (req, res) => {
    const id = req.params.id;
    const { nom, note_math, note_phys } = req.body;
    const sql = "UPDATE Etudiant SET nom=?, note_math=?, note_phys=? WHERE numEt=?";
    db.query(sql, [nom, note_math, note_phys, id], (err, result) => {
        if(err) throw err;
        res.json({ message: "Etudiant modifié" });
    });
});

// Supprimer étudiant
app.delete("/etudiants/:id", (req, res) => {
    const id = req.params.id;
    db.query("DELETE FROM Etudiant WHERE numEt=?", [id], (err, result) => {
        if(err) throw err;
        res.json({ message: "Etudiant supprimé" });
    });
});

// Statistiques
app.get("/stats", (req, res) => {
    const sql = `
        SELECT 
            AVG((note_math+note_phys)/2) AS moyenne_classe,
            MIN((note_math+note_phys)/2) AS min,
            MAX((note_math+note_phys)/2) AS max,
            SUM(CASE WHEN (note_math+note_phys)/2 >= 10 THEN 1 ELSE 0 END) AS admis,
            SUM(CASE WHEN (note_math+note_phys)/2 < 10 THEN 1 ELSE 0 END) AS redoublants
        FROM Etudiant`;
    db.query(sql, (err, result) => {
        if(err) throw err;
        res.json(result[0]);
    });
});

app.listen(5000, ()=>console.log("Serveur lancé sur port 5000"));