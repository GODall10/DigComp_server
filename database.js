require('dotenv').config();
const mysql =require('mysql2')


const connection = mysql.createConnection({
    host: process.env.HOST,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: "login",
});
connection.connect(function (err) {
    if(err) {
        console.error('Errore di connessione', err);
        return;
    }
    console.log('Connesso al database');
})
module.exports = connection;
