const express = require('express');
const cors = require('cors');
const { getPokemones } = require('./db.js');

const app = express();


app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
  res.send('API de Pokémon conectada a PostgreSQL corriendo perfectamente.');
});


app.get('/pokemones', async (req, res) => {
  try {
    const data = await getPokemones();
    res.status(200).json({
      total: data.length,
      pokemones: data
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Internal Server Error');
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto: ${PORT}`);
});