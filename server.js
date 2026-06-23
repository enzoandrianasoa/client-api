// Appeler express
const express = require('express');

const PORT = 3000;

// Execution du serveur Express
const app = express();

// Création des données
const clients = [
    {id: 1, nom: "RAKOTO", prenom: "Jean Marc", email:"jean.marc.rakoto@gmail.com", telephone: "0384691741", adresse: "Isotry"},
    {id: 2, nom: "RASOA", prenom: "Josephine", email:"josephine.rasoa@gmail.com", telephone: "0321705035", adresse: "Behoririka"},
    {id: 3, nom: "RABE", prenom: "Koto", email:"koto.rabe@gmail.com", telephone: "0341234567", adresse: "Ankadifostsy"},
];

// Web Service 1 
app.get("/clients", (req, res) => {
    res.json(clients);
});

// Web Service 2
app.get("/clients/:id", (req, res) => {
    const client = clients.find(c => c.id === parseInt(req.params.id));
    if(!client){
        return res.status(404).send("Client non trouvé");
    }
    res.json(client);
})

// Web Service 3
app.get("/clients/name/:nom", (req, res) => {
    const client = clients.find(c => c.nom === req.params.nom);
    if(!client){ 
        return res.status(404).send("Client non trouvé");
    }
    res.json(client);
})


// Démarrage du serveur
app.listen(PORT, () => {
    console.log("Server is running !");  
})
