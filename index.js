const express = require('express');
const cors = require('cors');
const app = express();

// Utilisation du port fourni par l'hébergeur (Render) ou 8080 en local
const port = process.env.PORT || 8080;

// Autorise les requêtes provenant d'autres domaines (indispensable pour que le client distant puisse lire l'API)
app.use(cors());

// Structure de données stockant les messages en mémoire
let messages = [];
let idCounter = 0;

// 1. Ajouter un message 
app.get('/msg/post/:msg', (req, res) => {
    const texte = unescape(req.params.msg);
    const pseudo = req.query.pseudo || 'Anonyme'; // Récupère le pseudo en paramètre de requête
    const date = new Date().toLocaleString(); // Date formatée

    const nouveauMessage = {
        id: idCounter++,
        texte: texte,
        pseudo: pseudo,
        date: date
    };

    messages.push(nouveauMessage);
    res.json({ code: 1, id: nouveauMessage.id });
});

// 2. Récupérer TOUS les messages
app.get('/msg/getAll', (req, res) => {
    res.json(messages);
});

// 3. Récupérer le nombre de messages
app.get('/msg/nber', (req, res) => {
    res.json({ count: messages.length });
});

// 4. Récupérer un message par son numéro (ID)
app.get('/msg/get/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const msg = messages.find(m => m.id === id);
    if (msg) {
        res.json({ code: 1, message: msg });
    } else {
        res.json({ code: 0, erreur: "Message non trouvé" });
    }
});

// 5. Effacer un message de la liste
app.get('/msg/del/:id', (req, res) => {
    const id = parseInt(req.params.id);
    messages = messages.filter(m => m.id !== id);
    res.json({ code: 1, info: "Message supprimé si existant" });
});

// Lancement du serveur
app.listen(port, () => {
    console.log(`Serveur démarré sur le port ${port}`);
});