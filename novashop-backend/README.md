# NovaShop Backend

Backend de NovaShop, una aplicación web para la gestión comercial e inventario de pequeñas empresas. Este componente proporciona una API REST desarrollada con Node.js y Express, encargada de procesar las solicitudes del frontend, aplicar las reglas de negocio y comunicarse con una base de datos MySQL.

## 1. Funcionalidades

- Autenticación de usuarios mediante correo electrónico y contraseña.
- Generación y validación de tokens JWT.
- Consulta, registro, actualización y eliminación de productos.
- Consulta de categorías.
- Control de acceso mediante roles.
- Conexión y persistencia de información en MySQL.

## 2. Tecnologías y dependencias

| Tecnología   | Descripción                                             |
| ------------ | ------------------------------------------------------- |
| Node.js      | Entorno de ejecución de JavaScript.                     |
| Express 5    | Framework para desarrollar la API REST.                 |
| MySQL2       | Conexión y consultas a la base de datos MySQL.          |
| bcryptjs     | Hash y verificación de contraseñas.                     |
| jsonwebtoken | Generación y verificación de tokens JWT.                |
| dotenv       | Administración de variables de entorno.                 |
| cors         | Configuración de acceso entre diferentes orígenes.      |
| Nodemon      | Reinicio automático del servidor durante el desarrollo. |

## 3. Estructura del backend

```text
novashop-backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── category.controller.js
│   │   └── product.controller.js
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   └── role.middleware.js
│   ├── models/
│   │   └── product.model.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── category.routes.js
│   │   └── product.routes.js
│   └── app.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 4. Servicios de la API REST

Los endpoints están organizados bajo el prefijo `/api`.

### Autenticación

| Método | Endpoint          | Descripción                                    |
| ------ | ----------------- | ---------------------------------------------- |
| POST   | `/api/auth/login` | Valida las credenciales y genera un token JWT. |

El registro público de usuarios no está habilitado. Solo las cuentas con rol Administrador o Vendedor pueden iniciar sesión.

### Productos

| Método | Endpoint            | Descripción                         |
| ------ | ------------------- | ----------------------------------- |
| GET    | `/api/products`     | Consulta los productos registrados. |
| POST   | `/api/products`     | Registra un producto.               |
| PUT    | `/api/products/:id` | Actualiza un producto.              |
| DELETE | `/api/products/:id` | Elimina un producto.                |

### Categorías

| Método | Endpoint          | Descripción                          |
| ------ | ----------------- | ------------------------------------ |
| GET    | `/api/categories` | Consulta las categorías registradas. |

## 5. Autenticación y autorización

La API utiliza JSON Web Token (JWT) para identificar a los usuarios autenticados.

Las solicitudes a las rutas protegidas deben incluir el siguiente encabezado:

```http
Authorization: Bearer <token>
```

### Roles y permisos

| Rol           |  ID | Permisos                                                                     |
| ------------- | --: | ---------------------------------------------------------------------------- |
| Administrador |   1 | Consultar, registrar, actualizar y eliminar productos. Consultar categorías. |
| Vendedor      |   2 | Consultar, registrar y actualizar productos. Consultar categorías.           |
| Cliente       |   3 | Sin acceso al sistema operativo.                                             |

Las rutas protegidas utilizan middleware de autenticación y autorización para verificar la identidad y los permisos del usuario.

## 6. Requisitos

- Node.js y npm.
- Servidor MySQL.
- Base de datos `novashop_db`.

## 7. Instalación y configuración

### 7.1. Instalar dependencias

Desde este directorio, ejecutar:

```bash
npm install
```

### 7.2. Configurar la base de datos

Crear previamente la base de datos MySQL `novashop_db` y las tablas requeridas por la aplicación.

La estructura debe estar disponible antes de iniciar el servidor.

### 7.3. Configurar variables de entorno

Crear un archivo `.env` en la raíz del backend, tomando como referencia `.env.example`.

Configurar los siguientes valores:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=novashop_db
JWT_SECRET=tu_clave_secreta
```

Los valores deben adaptarse a la configuración local de MySQL. La variable `JWT_SECRET` debe contener una clave secreta propia.

**Importante:** no publicar el archivo `.env` ni compartir credenciales o claves secretas.

## 8. Ejecución

### Modo desarrollo

```bash
npm run dev
```

Utiliza Nodemon para reiniciar automáticamente el servidor cuando se detectan cambios en los archivos del código fuente.

### Modo normal

```bash
npm start
```

Por defecto, el servidor utiliza el puerto 3000 y la API queda disponible en:

```text
http://localhost:3000
```

## 9. Pruebas

Los servicios pueden verificarse mediante Postman.

Se recomienda comprobar:

- Inicio de sesión con credenciales válidas e inválidas.
- Rechazo de cuentas que no tienen permisos.
- Rechazo de solicitudes sin token válido.
- Consulta de productos.
- Registro y actualización de productos.
- Eliminación de productos según el rol.
- Consulta de categorías.
- Manejo de respuestas HTTP y errores.

## 10. Seguridad

- Las contraseñas se verifican mediante bcryptjs.
- Los tokens JWT tienen un tiempo de expiración.
- Las rutas protegidas requieren autenticación.
- Los permisos se controlan mediante roles.
- Las credenciales se administran mediante variables de entorno.

## 11. Control de versiones

Repositorio: https://github.com/aizath97-pixel/novashop-project

Rama principal: `main`.

## 12. Licencia

ISC.
