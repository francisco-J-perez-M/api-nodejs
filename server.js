const express = require('express');
const app = express();
app.use(express.json());

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});

// Base de datos en memoria
let usuarios = [
    { id: 1, name: "Juan Perez", email: "juan@example.com" }
];

// CREAR (POST)
app.post('/users', (req, res) => {
    const { name, email } = req.body;
    const nuevoUsuario = { id: usuarios.length + 1, name, email };
    usuarios.push(nuevoUsuario);
    res.status(201).json(nuevoUsuario);
});

// LEER (GET)
app.get('/users', (req, res) => {
    res.json(usuarios);
});

app.get('/users/:id', (req, res) => {
    const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json(usuario);
});

// ACTUALIZAR (PUT)
app.put('/users/:id', (req, res) => {
    const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });
    
    const { name, email } = req.body;
    if (name) usuario.name = name;
    if (email) usuario.email = email;
    
    res.json(usuario);
});

// ELIMINAR (DELETE)
app.delete('/users/:id', (req, res) => {
    const indice = usuarios.findIndex(u => u.id === parseInt(req.params.id));
    if (indice === -1) return res.status(404).json({ message: "Usuario no encontrado" });
    
    usuarios.splice(indice, 1);
    res.status(204).send();
});
