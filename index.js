const express = require('express');
const cors = require('cors');
const { getActors, insertActor, updateActorNationality, deleteActor } = require('./db.js');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/actors', async (req, res) => {
  try {
    const data = await getActors();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});


app.post('/actors', async (req, res) => {
  try {
    const { name, birthdate, nationality } = req.body;

    if (!name || !birthdate || !nationality) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios' });
    }

    const results = await insertActor(name, birthdate, nationality);
    const insertedCount = results.rowCount;

    res.status(201).json({
      message: `${insertedCount} Actor ingresado correctamente.`,
      actor: results.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

app.put('/actors', async (req, res) => {
  try {
    const { id, nationality } = req.body;

    if (!id || !nationality) {
      return res.status(400).json({ message: 'ID y Nacionalidad son requeridos' });
    }

    const results = await updateActorNationality(id, nationality);

    if (results.rowCount > 0) {
      res.status(200).json({
        message: `Nacionalidad actualizada para el actor con ID: ${id}`,
        actor: results.rows[0]
      });
    } else {
      res.status(404).json({ message: 'Actor no encontrado' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});


app.delete('/actors', async (req, res) => {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({ message: 'El ID es requerido' });
    }

    const results = await deleteActor(id);

    if (results.rowCount > 0) {
      res.status(200).json({
        message: `Actor con ID: ${id} eliminado correctamente`
      });
    } else {
      res.status(404).json({ message: 'Actor no encontrado' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});