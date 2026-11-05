# NovaShop Backend

Backend de NovaShop, desarrollado con Node.js y Express. Proporciona una API REST para la gestión de productos, consulta de categorías, registro de usuarios y autenticación mediante JWT.

## Tecnologías utilizadas

- Node.js
- Express.js
- MySQL
- mysql2
- bcryptjs
- jsonwebtoken
- dotenv
- nodemon

## Requisitos

- Node.js 18 o superior.
- MySQL en ejecución.
- npm.

## Instalación

Desde la carpeta `novashop-backend`, ejecutar:

```bash
npm install
```

## Configuración del entorno

Crear un archivo `.env` en la raíz de `novashop-backend`, tomando como referencia `.env.example`.

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=novashop_db
JWT_SECRET=tu_clave_secreta
```

Configurar los datos de conexión correspondientes a la instalación local de MySQL y establecer una clave secreta para la generación y verificación de tokens JWT.

La base de datos `novashop_db` y sus tablas deben estar creadas antes de ejecutar la aplicación.

**Importante:** no publicar el archivo `.env` ni compartir sus credenciales.

## Ejecución

### Desarrollo

```bash
npm run dev
```

Este comando inicia el servidor utilizando nodemon.

### Ejecución normal

```bash
npm start
```

El servidor estará disponible en:

```text
http://localhost:3000
```

## Endpoints de la API

Todas las rutas utilizan el prefijo `/api`.

### Autenticación

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/api/auth/register` | Registra un usuario. |
| POST | `/api/auth/login` | Inicia sesión y genera un token JWT. |

El registro asigna automáticamente el rol Cliente. Las contraseñas se almacenan mediante hash generado con bcryptjs.

### Productos

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/api/products` | Consulta los productos. | Administrador y Vendedor |
| POST | `/api/products` | Registra un producto. | Administrador y Vendedor |
| PUT | `/api/products/:id` | Actualiza uno o varios campos de un producto según su identificador. Los campos omitidos conservan sus valores actuales. | Administrador y Vendedor |
| DELETE | `/api/products/:id` | Elimina un producto. | Administrador |

### Categorías

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/api/categories` | Consulta las categorías. | Administrador, Vendedor y Cliente |

## Autenticación y autorización

La API utiliza JSON Web Token (JWT) para verificar la identidad de los usuarios.

Después de iniciar sesión correctamente, el servidor devuelve un token que debe incluirse en las solicitudes a rutas protegidas.

Encabezado HTTP:

```http
Authorization: Bearer <token>
```

El middleware de autenticación verifica la validez del token y obtiene los datos del usuario.

Posteriormente, el middleware de autorización comprueba si el rol del usuario tiene permiso para ejecutar la operación solicitada.

### Roles del sistema

| Rol | Identificador | Permisos principales |
|---|---:|---|
| Administrador | 1 | Gestión completa de productos y consulta de categorías. |
| Vendedor | 2 | Consulta, registro y actualización de productos. |
| Cliente | 3 | Consulta de categorías. |

## Códigos de respuesta HTTP

La API utiliza códigos de estado HTTP para indicar el resultado de las solicitudes.

| Código | Significado |
|---|---|
| 200 | Solicitud procesada correctamente. |
| 201 | Recurso creado correctamente. |
| 400 | Solicitud con datos inválidos o incompletos. |
| 401 | No autenticado: token ausente, inválido o expirado, o credenciales incorrectas. |
| 403 | Usuario autenticado sin permisos para realizar la operación. |
| 404 | Recurso no encontrado. |
| 409 | Conflicto: recurso duplicado o imposibilidad de realizar una operación debido a registros relacionados. |
| 500 | Error interno del servidor. |

## Pruebas con Postman

Se recomienda utilizar Postman para verificar los endpoints de la API.

Las pruebas realizadas y contempladas incluyen:

- Registro de usuarios con datos válidos e inválidos.
- Inicio de sesión con credenciales correctas e incorrectas.
- Acceso a rutas protegidas sin token.
- Acceso con tokens inválidos o expirados.
- Verificación de permisos según el rol.
- Operaciones de consulta, creación, actualización y eliminación de productos.
- Consulta de categorías con usuarios autenticados.

## Estructura del backend

```text
novashop-backend/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── src/
    ├── app.js
    ├── config/
    │   └── database.js
    ├── controllers/
    │   ├── auth.controller.js
    │   ├── category.controller.js
    │   └── product.controller.js
    ├── middlewares/
    │   ├── auth.middleware.js
    │   └── role.middleware.js
    ├── models/
    │   └── product.model.js
    └── routes/
        ├── auth.routes.js
        ├── category.routes.js
        └── product.routes.js
```

## Seguridad

- Las contraseñas se almacenan mediante hash con bcryptjs.
- Los tokens JWT tienen un tiempo de expiración.
- Las rutas protegidas requieren autenticación.
- Los permisos se verifican mediante roles.
- Las credenciales y claves secretas se configuran mediante variables de entorno.

## Licencia

ISC.