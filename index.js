const express = require('express')
const app = express()
const port = 3000

let allLivres = ["Le Petit Prince", "L'Étranger", "Les Misérables", "Madame Bovary", "Le Comte de Monte-Cristo"];
let livresUtilisateurs = [];

app.get('/', (req, res) => {
  res.sendFile('frontend/index.html', { root: __dirname })
})


app.get('/api/add', (req, res) => {
  console.log("Received request to add a book");
  console.log(req);
  const book = req.query.book;
  if (allLivres.includes(book)) {
    livresUtilisateurs.push(book);
    res.json({ success: true, message: `Book "${book}" added successfully.` });
  } else {
    res.status(404).json({ success: false, message: `Book "${book}" not found.` });
  }
})

app.get('/api/livres', (req, res) => {
    res.json({ livres: livresUtilisateurs });
})

app.get('/api/search', (req, res) => { 
    const query = req.query.q;
    const results = allLivres.filter(book => book.toLowerCase().includes(query.toLowerCase()));
    res.json({ results });
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
