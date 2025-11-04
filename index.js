// index.js
// Se usa la sintaxis moderna de ES Modules (import)

import express from 'express';

const app = express();


// Middleware para parsear JSON
app.use(express.json());

// --- Endpoint de Status ---
// Método: GET
// Ruta: /status
app.get('/status', (req, res) => {
    // Código de estado 200 (OK)
    res.status(200).json({
        status: 'ok',
        message: 'Servicio funcionando correctamente',
        timestamp: new Date().toISOString()
    });
});
// ----------------------------

// Endpoint de la ruta raíz
app.get('/', (req, res) => {
    res.send('Servidor Node.js con Express funcionando.');
});


// Puerto
const port = 3000;
app.listen(port, () => {
  console.log(` Servidor escuchando en: http://localhost:${port}`);
});
