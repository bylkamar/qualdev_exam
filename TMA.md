# Documentation liée au prochaines évolution ultérieur de l'application

Tâches respectives à implémenter via l'ordre de priorité P1 (Faible) P3 Haute

- P3 (Correction): Déplace la logique métier complète de l'application actuel dans le dossier backend actuellement


    app.get('/api/search', (req, res) => {
    
    const  query  =  req.query.q;
    
    const  results  =  allLivres.filter(book  =>  book.toLowerCase().includes(query.toLowerCase()));
    
    res.json({ results });
    
    })


- P1(Prévention) Changer le titre de l'application (Hello World) pour l'utilisation en production finale (éviter une dette technique facilement évitable)

- P2(Evolution) Ajouter un workflow

- P1 (Prévention) Ajouter des logs d'utilisation/serveurs

- P2 Actuellement pour des raisons de déploiement rapide la logique métier est dispatcher dans le fichier HTML, il faudrait l'externaliser via un script (include )
<script type="text/javascript" src="lenomdufichier.js"></script>


# Procédure en cas de bug critique:

- Vérification de l'origine (API? Logique métier ? Erreur de cache ?)
- Retester l'ensemble de l'applications (tests unitaires)
- Vérifier éventuels erreurs dans les fichiers logs du seveur qui sera à implémenter
- Contacter le gestionnaire de l'applicaton

En cas de besoins merci de me contacter sur l'espace personnel.