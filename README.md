# Actividad 2

# Actividad 3: Operaciones de Modificación de Datos (CRUD) - Tabla Actors

## 📝 Respuestas de Control Técnico

### 1. ¿Qué variable de pg.Result es utilizada para contar el número de registros afectados?

Se utiliza la propiedad **`rowCount`**[cite: 886, 914]. [cite_start]El objeto devuelto tras la ejecución de consultas con la librería `pg` incluye este parámetro que indica de forma precisa cuántas filas resultaron modificadas, añadidas o removidas por la instrucción SQL ejecutada.

### 2. ¿Cómo podrías evitar la eliminación de datos accidentalmente?

Se pueden aplicar las siguientes metodologías de seguridad:
**Consultas Parametrizadas estrictas:** Obligar a que todo proceso de borrado viaje indexado por parámetros posicionales seguros (`$1`) ligados a campos únicos e inmutables, evitando ejecuciones accidentales generalizadas.

- **Borrado Lógico (Soft Delete):** Consiste en implementar una columna de control de estado en las tablas (por ejemplo, un campo booleano `is_active`). En lugar de destruir el registro físicamente con un `DELETE`, se ejecuta un `UPDATE` desactivando el campo, de modo que la información no se pierda del disco.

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

## 📝 Como se solicito se mantuvo el proyecto pero se agrego la siguiente tabla

```sql
CREATE TABLE actors (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    birthdate DATE NOT NULL,
    nationality TEXT NOT NULL
);

INSERT INTO actors (name, birthdate, nationality) VALUES
('Leonardo DiCaprio', '1974-11-11', 'American'),
('Pedro Pascal', '1975-04-02', 'Chilean'),
('Natalie Portman', '1981-06-09', 'Israeli-American'),
('Cillian Murphy', '1976-05-25', 'Irish'),
('Margot Robbie', '1990-07-02', 'Australian');
```
