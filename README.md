# Actividad 2

## 🚀 Respuestas Prácticas - Aprendizaje Esperado N° 2

### Si gestionaras una base de datos con 1 millón de registros en una tabla, ¿Justificarías el uso de cursores?

**Sí, está totalmente justificado y es una necesidad crítica de arquitectura por las siguientes razones:**

1. **Optimización del uso de Memoria (RAM):** Si realizamos una consulta simple como `SELECT * FROM tabla` sobre un millón de filas, Node.js intentará mapear y cargar absolutamente todos los registros en la memoria RAM del servidor de aplicaciones de un solo viaje antes de procesarlos. Esto causaría de inmediato un desbordamiento de memoria (_Out of Memory Error_) o colapsaría el proceso single-thread de Node.js. El cursor lee de forma eficiente en bloques (_chunks_ o _batches_), manteniendo un uso de memoria bajo y constante.
2. **Procesamiento en Lotes (Batching):** Un cursor nos permite usar métodos como `cursor.read(batchSize)`, descargando, por ejemplo, de a 2,000 o 5,000 registros por iteración. Una vez que el servidor procesa o transmite ese lote, la memoria se libera para recibir el siguiente, permitiendo trabajar con volúmenes masivos de datos de forma estable.
3. **Mejora en la Latencia Inicial:** Al usar cursores no hay que esperar a que se procesen las 1,000,000 de filas en el motor de base de datos para empezar a responder. La aplicación puede empezar a recibir, transformar o transmitir los primeros bloques de inmediato (streaming de datos), mejorando drásticamente los tiempos de respuesta percibidos.

```sql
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
```
