# Las cartas de la memoria

Juego web de memoria basado en una baraja de poker. Los jugadores compiten por encontrar parejas de cartas y conseguir la mayor puntuación. Encontrar una pareja de jokers otorga un bonus de **50 puntos**.

## Características

- Tablero de 22 cartas: 10 parejas y 2 jokers.
- De 2 a 4 jugadores.
- Nombres de jugadores editables.
- Turnos automáticos.
- El jugador conserva el turno cuando encuentra una pareja.
- Cambio de turno cuando las cartas no coinciden.
- Bonus de 50 puntos por encontrar los jokers.
- Marcador, cronómetro y contador de parejas.
- Modal de ganador y opción para comenzar otra partida.
- Diseño responsive para escritorio y móvil.

## Cómo ejecutar

El proyecto no necesita instalar dependencias.

Puedes abrir directamente `index.html` en el navegador o iniciar un servidor local:

```bash
python3 -m http.server 8000
```

Después visita:

```text
http://localhost:8000/
```

## Cómo jugar

1. Edita los nombres de los jugadores si lo deseas.
2. Pulsa dos cartas para descubrirlas.
3. Si forman una pareja, sumas puntos y mantienes el turno.
4. Si no coinciden, las cartas se ocultan y juega la siguiente persona.
5. Encuentra los dos jokers para obtener el bonus especial.
6. Gana quien tenga más puntos al descubrir todas las parejas.

## Estructura

```text
.
├── index.html   # Estructura de la interfaz
├── styles.css   # Diseño visual y responsive
├── app.js       # Lógica del juego
└── README.md    # Documentación
```

## Tecnologías

- HTML5
- CSS3
- JavaScript
- Python `http.server` para desarrollo local
