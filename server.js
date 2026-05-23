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
