const mysql = require("mysql2");

const db = mysql.createConnection({
host:"localhost",
user:"root",
password:"",
database:"gestion_etudiant"
});

db.connect(err=>{
if(err){
console.log("Erreur connexion");
}else{
console.log("MySQL connecté");
}
});

module.exports = db;