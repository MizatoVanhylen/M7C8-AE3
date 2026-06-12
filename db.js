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

const getActors = async () => {
  let client;
  try {
    client = await pool.connect();
    const query = 'SELECT * FROM actors ORDER BY id ASC;';
    const { rows } = await client.query(query);
    return rows;
  } catch (error) {
    console.error("Error en getActors:", error.message);
    throw error;
  } finally {
    if (client) client.release();
  }
};

const insertActor = async (name, birthdate, nationality) => {
  let client;
  try {
    client = await pool.connect();
    const query = 'INSERT INTO actors (name, birthdate, nationality) VALUES ($1, $2, $3) RETURNING *;';
    const values = [name, birthdate, nationality];

    const result = await client.query(query, values);
    return result; // Devuelve el objeto completo para evaluar rowCount
  } catch (error) {
    console.error("Error en insertActor:", error.message);
    throw error;
  } finally {
    if (client) client.release();
  }
}

const updateActorNationality = async (id, nationality) => {
  let client;
  try {
    client = await pool.connect();
    const query = 'UPDATE actors SET nationality = $1 WHERE id = $2 RETURNING *;';
    const values = [nationality, id];

    const result = await client.query(query, values);
    return result;
  } catch (error) {
    console.error("Error en updateActorNationality:", error.message);
    throw error;
  } finally {
    if (client) client.release();
  }
};


const deleteActor = async (id) => {
  let client;
  try {
    client = await pool.connect();
    const query = 'DELETE FROM actors WHERE id = $1 RETURNING *;';
    const values = [id];

    const result = await client.query(query, values);
    return result;
  } catch (error) {
    console.error("Error en deleteActor:", error.message);
    throw error;
  } finally {
    if (client) client.release();
  }
};

module.exports = {
  getActors,
  insertActor,
  updateActorNationality,
  deleteActor
};