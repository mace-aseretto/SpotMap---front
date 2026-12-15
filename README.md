# SpotMap Frontend

## Descripción

SpotMap es una aplicación web desarrollada con React que permite
descubrir skateparks y spots de street skateboarding, consultar
su información y guardar los lugares favoritos.

La aplicación consume los datos de SpotMap API, un backend
desarrollado con Node.js, Express y MongoDB.

## Funcionalidades

- Visualización de skateparks y street spots.
- Búsqueda de spots por nombre.
- Filtrado por categorías.
- Visualización de fotografías.
- Añadir y eliminar spots de favoritos.
- Persistencia de favoritos mediante localStorage.
- Diseño responsive.
- Consumo de una API REST.

## Tecnologías utilizadas

### Frontend

- React
- JavaScript
- HTML
- CSS
- Vite
- Fetch API
- LocalStorage

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- Docker

### Control de versiones

- Git
- GitHub

## Hooks de React

### useState

Gestiona los estados de la aplicación:

- Texto del buscador.
- Categoría seleccionada.
- Spots obtenidos de la API.
- Lista de favoritos.

### useEffect

Se utiliza para:

- Realizar la petición a la API al cargar la aplicación.
- Guardar los favoritos en localStorage cuando se modifican.

## Props

Las props permiten comunicar los componentes y transmitir
información y funciones desde el componente padre a los hijos.

## Componentes

| Componente | Responsabilidad |
|---|---|
| Header | Cabecera de la aplicación. |
| SearchBar | Búsqueda de spots por nombre. |
| Filters | Filtrado por categorías. |
| SpotList | Visualización de la lista de spots. |
| SpotCard | Información individual de cada spot. |
| Favorites | Visualización de los spots favoritos. |
| Footer | Pie de página. |

## Estructura del proyecto

```text
spotmap-front/
├── data/
│   └── SpotMap.spots.json
├── public/
│   └── spots/
├── src/
│   ├── assets/
│   ├── componentes/
│   │   ├── Header/
│   │   ├── SearchBar/
│   │   ├── Filters/
│   │   ├── SpotList/
│   │   ├── SpotCard/
│   │   ├── Favorites/
│   │   └── Footer/
│   ├── services/
│   │   └── spotServices.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md
```

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/mace-aseretto/SpotMap---front.git
cd SpotMap---front
```

### 2. Instalar las dependencias

```bash
npm install
```

### 3. Iniciar el backend

Desde el directorio de SpotMap API, con su configuración
de entorno preparada, ejecutar:

```bash
docker compose up -d --build
```

La API debe estar disponible en:

```text
http://localhost:3000/api/spots
```

### 4. Importar los datos de ejemplo

Abrir MongoDB Compass y conectarse a:

```text
mongodb://localhost:27017
```

Acceder a la base de datos SpotMap y a la colección spots.

Importar el archivo:

```text
data/SpotMap.spots.json
```

Este archivo contiene los datos de ejemplo de los spots.
Se recomienda importarlo en una colección vacía.

Los campos createdBy hacen referencia a usuarios de la base
de datos original. Para utilizar funcionalidades del backend
que dependan de dichos usuarios, será necesario actualizar
estas referencias.

### 5. Iniciar el frontend

Desde el directorio del frontend:

```bash
npm run dev
```

Abrir en el navegador:

```text
http://localhost:5173
```

## API REST

El frontend obtiene los datos mediante una petición HTTP GET.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /api/spots | Obtener todos los spots. |

La comunicación con el backend se gestiona desde
src/services/spotServices.js.

## LocalStorage

Los favoritos se almacenan en el navegador mediante localStorage.

Esto permite mantener los favoritos después de recargar o cerrar
la página, sin necesidad de implementar un sistema de autenticación.

## Flujo de trabajo con Git

- main: versión estable del proyecto.
- dev: rama de desarrollo e integración.
- componentes: desarrollo de los componentes.
- api: integración con el backend y funcionalidades.

Las ramas main y dev están protegidas y los cambios se integran
mediante Pull Requests.

## Proyecto académico

Proyecto individual desarrollado durante el bootcamp de desarrollo
web para aplicar los conocimientos adquiridos sobre React,
componentes, props, hooks, consumo de APIs y persistencia de datos.