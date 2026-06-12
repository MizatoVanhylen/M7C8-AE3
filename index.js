const express = require('express');
const cors = require('cors');
const { getPokemones, getPokemonById } = require('./db.js');

const app = express();

app.use(cors());
app.use(express.json());

// Endpoint raíz
app.get('/', (req, res) => {
  res.send('API de Pokémon con Prepared Statements corriendo perfectamente.');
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

app.get('/pokemones/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pokemon = await getPokemonById(id);

    if (!pokemon) {
      return res.status(404).json({
        error: "Not Found",
        message: `No se encontró ningún pokémon con el ID ${id}`
      });
    }

    res.status(200).json(pokemon);
  } catch (error) {
    console.error(error);
    res.status(400).json({
      error: "Bad Request",
      message: error.message
    });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto: ${PORT}`);
});