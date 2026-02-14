console.log("[INFO] Script loaded")

window.addEventListener('DOMContentLoaded', function () {
    const buttons = document.querySelectorAll(".cl");
    console.log(buttons);
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            fetch(`/api/add?book=${button.value}`)
                .then(response => response.json())
                .then(data => console.log(data))
                .catch(error => console.error('Error:', error));
        });
    });
});


function refreshDatabase() {
    fetch('/api/livres')
        .then(response => response.json())
        .then(data => {
            const livres = data.livres;
            document.getElementById('livresUtilisateurs').textContent = livres.join(', ');
        })
        .catch(error => console.error('Error:', error));
}

function searchBook() {
    const searchInput = document.getElementById('searchInput').value;
    fetch(`/api/search?q=${searchInput}`)
        .then(response => response.json())
        .then(data => {
            document.getElementById('searchResults').textContent = `Résultats: ${data.results.join(', ')}`;
        })
        .catch(error => console.error('Error:', error));
}