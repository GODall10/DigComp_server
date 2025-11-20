const express = require('express');
const router = express.Router();
const db = require('../database');
router.get('/', (req, res) => {
    const query = 'SELECT id FROM tabella WHERE area=? AND livello=? ORDER BY RAND() LIMIT 1';

    const area = req.query.area;
    const livello = req.query.livello;

    console.log("AREA:", area);
    console.log("LIVELLO:", livello);

    if (!area || !livello) {
        return res.status(400).json({ message: "area o livello non trovato" });
    }

    db.query(query, [area, livello], (err, results) => {
        if (err) {
            console.error("Query error:", err);
            return res.status(500).json({ message : "Errore query database" });
        }

        console.log("Risultati:", results);

        if (!results || results.length === 0) {
            return res.status(404).json({ message: "Nessun record trovato" });
        }

        res.json({ id: results[0].id });
    });
});
;
router.get('/corr/:id',(req,res)=>{
    const query = 'SELECT risposta_corr FROM tabella WHERE id=?'
    const id = req.params.id
    if (!id){
        return res.status(400).json({message: "id non trovato"})
    }
    db.query(query, id,(err,result)=>{
        if (err) {
            console.error("Query error:", err);
            return res.status(500).json({ message : "Errore query database" });
        }
        if (!result|| result.length===0){
            return res.status(404).json({message: "non trovato"})
        }
        res.json({risposta: result[0].risposta_corr})
    });
});
router.get('/domanda/:id',(req,res)=>{
    const query = 'SELECT domanda FROM tabella WHERE id=?'
    const id = req.params.id
    if (!id){
        return res.status(400).json({message: "id non trovato"})
    }
    db.query(query, id,(err,result)=>{
        if (err) {
            console.error("Query error:", err);
            return res.status(500).json({ message : "Errore query database" });
        }
        if (!result|| result.length===0){
            return res.status(404).json({message: "non trovato"})
        }
        res.json({domanda: result[0].domanda})
    });
});
router.get('/sbagliate/:id', (req, res) => {
    const query = 'SELECT risposte_sbagliate FROM tabella WHERE id=?';
    const id = req.params.id;

    if (!id){
        return res.status(400).json({ message: "id non trovato" });
    }

    db.query(query, [id], (err, result) => {
        if (err) {
            console.error("Query error:", err);
            return res.status(500).json({ message: "Errore query database" });
        }

        if (!result || result.length === 0) {
            return res.status(404).json({ message: "non trovato" });
        }

        // 👇 Prendi la riga
        const raw = result[0].risposte_sbagliate;

        // 👇 Se nel DB è salvato come stringa JSON, devi farne il parse

// Se il campo è tipo: "A, B, C"
        const array = raw.split(", ").map(s => s.trim());

        res.json({ risposte: array });

    });
});
module.exports = router;