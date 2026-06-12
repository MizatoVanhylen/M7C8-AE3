# Actividad 1: Conectando y administrando PostgreSQL con Node.js

# Actividad 1: Conectando y administrando PostgreSQL con Node.js

## 🗄️ Estructura de la Base de Datos (SQL)

Para replicar la base de datos utilizada en este proyecto en pgAdmin, cree una base de datos llamada `pokedex` y ejecute el siguiente script en el Query Tool:

````sql
CREATE TABLE pokemones (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL,
    experience INTEGER,
    weight DECIMAL
);

INSERT INTO pokemones (name, type, experience, weight) VALUES
('Pikachu', 'Electric', 112, 6.0),
('Charizard', 'Fire/Flying', 267, 90.5),
('Bulbasaur', 'Grass/Poison', 64, 6.9),
('Squirtle', 'Water', 63, 9.0),
('Gengar', 'Ghost/Poison', 250, 40.5);



## Respuestas a las Preguntas Prácticas

### a. ¿Por qué es mejor utilizar un pool de conexión, en vez de una simple?

El uso de un **Pool de Conexiones** (`pg.Pool`) ofrece ventajas críticas frente a una conexión simple (`pg.Client`):

1. **Rendimiento óptimo:** La conexión simple abre y cierra un canal de comunicación TCP con la base de datos por cada query, generando una alta latencia. El Pool mantiene un grupo de conexiones ya abiertas y preparadas para ser reutilizadas inmediatamente por cualquier petición entrante.
2. **Eficiencia de recursos:** Cada conexión abierta en PostgreSQL consume memoria en el servidor. Si cientos de usuarios abrieran conexiones individuales al mismo tiempo, el sistema colapsaría. El Pool limita y gestiona de forma inteligente el número máximo de conexiones concurrentes reales.
3. **Escalabilidad:** Permite atender múltiples peticiones concurrentes en aplicaciones web de alta demanda sin degradar la disponibilidad del servicio.

### b. Genera un error en la conexión de la base de datos y explica qué tipo de error es.

Si modificamos deliberadamente el archivo `.env` para escribir una contraseña errónea (`DB_PASSWORD=clave_incorrecta`), el servidor Node capturará y arrojará el siguiente mensaje en la consola al intentar consultar el endpoint `/pokemones`:

```text
Error al conectar a la base de datos: error: password authentication failed for user "postgres"
````
