const gestion = require('../backend/gestionLivres.cjs');
function testP() {
    console.log("Test function executed");
}

test('Test ajout livre', () => {
    const allLivres = ["Le Petit Prince", "L'Étranger", "Les Misérables", "Madame Bovary", "Le Comte de Monte-Cristo"];
    let livresUtilisateurs = [];
    const book = "Le Petit Prince";
    const result = gestion.addBook(book,livresUtilisateurs,allLivres);
    expect(result.success).toBe(true);
})

test('Test ajout livre inconnue', () => {
    const allLivres = ["Le Petit Prince", "L'Étranger", "Les Misérables", "Madame Bovary", "Le Comte de Monte-Cristo"];
    let livresUtilisateurs = [];
    const book = "Enfant inconnu";
    const result = gestion.addBook(book,livresUtilisateurs,allLivres);
    expect(result.success).toBe(false);
})