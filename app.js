const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('¡Hola Mundo con Express! y cambios...')
})
app.listen(port, () => {
    console.log(`El servidor está corriendo en http://localhost:${port}`)
})