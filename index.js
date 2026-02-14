import express from 'express'
const app = express()
const port = 3000
import {addBook} from './backend/gestionLivres.cjs';
let allLivres = ["Le Petit Prince", "L'Étranger", "Les Misérables", "Madame Bovary", "Le Comte de Monte-Cristo"];
let livresUtilisateurs = [];
// Middleware pour servir les fichiers statiques du dossier "frontend"
app.get('/', (req, res) => {
    res.sendFile('frontend/index.html', { root: '.' });
})

// Endpoint pour ajouter un livre à la liste des livres de l'utilisateur
app.get('/api/add', (req, res) => {
  const book = req.query.book;
  const result = addBook(book,livresUtilisateurs,allLivres);
  res.json(result);

})
// Endpoint pour récupérer les livres ajoutés par les utilisateurs
app.get('/api/livres', (req, res) => {
    res.json({ livres: livresUtilisateurs });
})
// Endpoint pour rechercher des livres
app.get('/api/search', (req, res) => { 
    const query = req.query.q;
    const results = allLivres.filter(book => book.toLowerCase().includes(query.toLowerCase()));
    res.json({ results });
})
// Démarrer le serveur
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
