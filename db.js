const { Pool } = require('pg');
require('dotenv').config();

const config = {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  allowExitOnIdle: process.env.ALLOW_EXIT_ON_IDLE === 'true',
};

const pool = new Pool(config);

const getPokemones = async () => {
  let client;
  try {
    client = await pool.connect();
    const query = 'SELECT * FROM pokemones;';
    const { rows: pokemones } = await client.query(query);
    return pokemones;
  } catch (error) {
    console.error("Error en getPokemones:", error.message);
    throw error;
  } finally {
    if (client) client.release();
  }
};

const getPokemonById = async (id) => {
  let client;
  try {
    if (!id || isNaN(id)) {
      throw new Error("El ID proporcionado debe ser un número válido.");
    }

    client = await pool.connect();
    const query = 'SELECT * FROM pokemones WHERE id = $1;';
    const values = [id];

    const { rows } = await client.query(query, values);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("Error en getPokemonById:", error.message);
    throw error;
  } finally {
    if (client) client.release();
  }
};

module.exports = {
  getPokemones,
  getPokemonById
};