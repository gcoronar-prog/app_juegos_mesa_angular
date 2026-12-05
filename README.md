# Calabozos Alcaloides — Tienda de juegos de mesa

Tienda online de juegos de cartas, rol, wargames y accesorios, hecha con **Angular 22**.
Proyecto de la asignatura Desarrollo Fullstack II (Duoc UC).

Repositorio: https://github.com/gcoronar-prog/app_juegos_mesa_angular

## Tecnologías

- Angular 22 (componentes standalone, signals, formularios reactivos)
- Bootstrap 5 y Bootstrap Icons
- json-server 0.17 como API REST simulada (`db.json`)
- Jasmine y Karma para las pruebas unitarias
- Compodoc para la documentación

## Requisitos

- Node.js y npm
- Instalar las dependencias:

```bash
npm install
```

## Cómo ejecutar

La app necesita dos terminales abiertas al mismo tiempo.

**Terminal 1: API (json-server)**

```bash
npm run api
```

Levanta la API en `http://localhost:3000` con dos recursos:

| Recurso   | URL                             |
| --------- | ------------------------------- |
| Productos | http://localhost:3000/productos |
| Usuarios  | http://localhost:3000/usuarios  |

**Terminal 2: aplicación Angular**

```bash
npm start
```

Abre `http://localhost:4200/` en el navegador.

> Si la API no está encendida, la app muestra el aviso "Error al conectar con el servidor".

## Usuarios de prueba

`db.json` trae dos usuarios: **admin** (rol administrador) y **cliente** (rol cliente).
Sus correos y contraseñas están en la sección `usuarios` de `db.json`.

## Funcionalidades

**Visitante**

- Ver productos por categoría y el detalle de cada producto
- Registrarse (con validaciones de nombre, edad mínima de 13 años, correo único y contraseña segura)
- Recuperar contraseña (simulado)

**Cliente**

- Agregar productos al carrito sin superar el stock disponible
- Comprar y ver el historial de compras
- Modificar los datos de su perfil

**Administrador**

- Bodega: crear, modificar y eliminar productos, y ajustar el stock
- Usuarios: cambiar el rol y eliminar usuarios

Las rutas `/perfil`, `/carrito` e `/historial` exigen haber iniciado sesión.
`/bodega` y `/usuarios` son solo para el administrador.

## Dónde se guardan los datos

| Dato                           | Dónde                       |
| ------------------------------ | --------------------------- |
| Productos y usuarios           | json-server (`db.json`)     |
| Sesión activa                  | `sessionStorage`            |
| Carrito e historial de compras | `localStorage`, por usuario |

## Pruebas unitarias

```bash
npm test
```

Las pruebas usan `HttpTestingController`, así que no necesitan json-server encendido y no modifican `db.json`.

## Documentación

```bash
npm run compodoc
```

Genera la documentación en la carpeta `documentation/` y la publica en `http://localhost:8080`.

## Build

```bash
npm run build
```

Deja los archivos compilados en `dist/`.

## Estructura

```
src/app/
├── data/          Interfaz Producto
├── json-service.ts  Llamadas HTTP a json-server
├── services/      Auth (usuarios y sesión), Catalogo (productos), Compras (carrito e historial)
└── pages/         Inicio, Login, Registro, Recuperar, Perfil, Categoria, Producto,
                   Carrito, Historial, Bodega, Usuarios, Menu
```

## Limitaciones conocidas

- Las contraseñas se guardan en texto plano en `db.json` y el login se valida en el navegador. Es aceptable para una API simulada, pero no para producción.
- El rol se guarda en `sessionStorage`: si el admin le cambia el rol a alguien con la sesión abierta, el cambio se aplica cuando esa persona vuelve a iniciar sesión.
