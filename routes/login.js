const express = require('express');
const router = express.Router();
const db = require('../database');
const bcrypt = require('bcrypt');
router.use(express.json())
//
router.get('/', (req, res) => {
    const query = 'SELECT * FROM login';
    db.query(query, (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send({error: err.message});
        }
        res.json(result);
    })

});
router.get('/control', (req, res) => {
    const username = req.query.username;
    const password = req.query.password;

    if (!username || !password) {
        return res.status(400).json({ exists: 0 });
    }

    const query = 'SELECT * FROM login WHERE username = ? AND password = ?';
    db.query(query, [username, password], (err, results) => {
        if (err) return res.status(500).json({ exists: 0 });

        res.json({ exists: results.length ? 1 : 0 });
    });
});

router.get('/:username', (req, res) => {
    const username = req.params.username;
    const query = 'SELECT password FROM login WHERE username = ?';
    db.query(query,[username], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send({message: 'errore nel server'});
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'utente non trovato' });
        }
        return res.status(200).json({message: "utente esistente"})
    })
})
router.post('/', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Campi mancanti' });
    }

    const query = 'INSERT INTO login (username, password) VALUES (?, ?)';

    db.query(query, [username, password], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: 'Errore nel server' });
        }

        res.status(201).json({
            message: 'Utente creato',
            userId: results.insertId
        });
    });
});
router.delete('/:id', (req, res) => {
    const id = req.params.id;

    if (!id) {
        return res.status(400).json({ message: 'ID mancante' });
    }

    const query = 'DELETE FROM login WHERE id = ?';

    db.query(query, [id], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: 'Errore nel server' });
        }

        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'Utente non trovato' });
        }

        res.json({ message: 'Utente eliminato', id });
    });
});


module.exports = router;