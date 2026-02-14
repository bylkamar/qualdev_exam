function addBook(book,livresUtilisateurs,allLivres) {
  if (allLivres.includes(book)) {
    livresUtilisateurs.push(book);
    return { success: true, message: `Book "${book}" added successfully.` };
  } else {
    return { success: false, message: `Book "${book}" not found.` };
  }
}

module.exports = { addBook };