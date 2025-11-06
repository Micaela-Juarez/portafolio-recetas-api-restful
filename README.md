# API RESTful de Recetas de Cocina - Autora: Micaela Maria Lujan Juarez

API CRUD desarrollada con *Node.js, **Express* y *MongoDB* siguiendo el patrón *MVC*.

---

## Stack Tecnológico
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- CORS

---

## Instalación

```bash
git clone https://github.com/Micaela-Juarez/portafolio-recetas-api-restful.git
mkdir recetas-api
cd recetas-api
npm init -y
npm install express mongoose dotenv cors
npm install --save-dev nodemon

```

---

## Crea un archivo .env con:
PORT=4000
MONGODB_URI=tu_uri_de_mongodb_atlas

---

## Comandos - POSTMAN o Thunder Client

## Método	   Endpoint	            Descripción

```bash

GET	        /api/recipes	        Listar todas las recetas
GET	        /api/recipes/:id	    Obtener una receta por ID
POST        /api/recipes	        Crear una receta
PUT	        /api/recipes/:id	    Actualizar receta
DELETE	    /api/recipes/:id	    Eliminar receta


Ejemplo de body JSON para POST:
{
  "title": "Tarta de Manzana",
  "ingredients": ["manzanas", "harina", "azúcar", "huevo"],
  "steps": ["Precalentar el horno", "Mezclar ingredientes", "Hornear 40 min"],
  "cookingTime": 40
}

```

---