# NovaShop

NovaShop es una solución web orientada a la gestión de procesos comerciales de pequeñas empresas. Permite administrar productos, consultar categorías, controlar inventarios y gestionar usuarios mediante una interfaz web conectada a una API REST.

El proyecto utiliza una arquitectura cliente-servidor, con un backend desarrollado en Node.js y Express y una base de datos MySQL para la persistencia de la información.

## Descripción general

Las funcionalidades principales del sistema son:

- Registrar, consultar, actualizar y eliminar productos.
- Consultar categorías almacenadas en la base de datos.
- Visualizar productos y niveles de inventario.
- Registrar usuarios e iniciar sesión.
- Autenticar solicitudes mediante tokens JWT.
- Controlar el acceso a las operaciones según el rol del usuario.

## Tecnologías utilizadas

- **Frontend:** HTML5, CSS3 y JavaScript.
- **Backend:** Node.js y Express.js.
- **Base de datos:** MySQL.
- **Autenticación:** JSON Web Token (JWT) y bcryptjs.
- **Herramientas:** Visual Studio Code, MySQL Workbench, Postman y Git.

## Estructura del proyecto

```text
NovaShop-project/
├── .postman/
│   └── resources.yaml
├── frontend/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── novashop-backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   ├── category.controller.js
│   │   │   └── product.controller.js
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js
│   │   │   └── role.middleware.js
│   │   ├── models/
│   │   │   └── product.model.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── category.routes.js
│   │   │   └── product.routes.js
│   │   └── app.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
├── postman/
│   └── globals/
│       └── workspace.globals.yaml
└── README.md
```

## Servicios de la API REST

El backend expone los siguientes endpoints bajo el prefijo `/api`.

### Autenticación

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/api/auth/register` | Registra un nuevo usuario. |
| POST | `/api/auth/login` | Verifica las credenciales e inicia sesión, generando un token JWT. |

El registro asigna automáticamente el rol Cliente. Las contraseñas se almacenan mediante hash con bcryptjs.

### Productos

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/products` | Consulta los productos registrados. |
| POST | `/api/products` | Registra un producto. |
| PUT | `/api/products/:id` | Actualiza un producto por su identificador. |
| DELETE | `/api/products/:id` | Elimina un producto por su identificador. |

### Categorías

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/categories` | Consulta las categorías registradas. |

## Autenticación y control de acceso

La API utiliza JWT para autenticar a los usuarios y middleware de autorización para controlar el acceso a las operaciones.

Las rutas protegidas requieren un token válido enviado mediante el encabezado HTTP:

```http
Authorization: Bearer <token>
```

### Roles del sistema

| Rol | Identificador | Permisos principales |
|---|---:|---|
| Administrador | 1 | Consultar, registrar, actualizar y eliminar productos. |
| Vendedor | 2 | Consultar, registrar y actualizar productos. |
| Cliente | 3 | Consultar categorías. |

## Requisitos

- Node.js 18 o superior.
- MySQL.
- Navegador web moderno.
- Postman (recomendado para probar los servicios).

## Instalación y configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/aizath97-pixel/novashop-project.git
cd novashop-project
```

### 2. Instalar las dependencias

```bash
cd novashop-backend
npm install
```

### 3. Configurar la base de datos

Crear la base de datos MySQL denominada `novashop_db` y disponer de las tablas requeridas por la aplicación (`usuarios`, `roles`, `productos` y `categorias`).

La estructura de la base de datos debe estar creada previamente en MySQL Workbench antes de ejecutar el backend.

### 4. Configurar las variables de entorno

Crear un archivo `.env` dentro de `novashop-backend`, tomando como referencia `.env.example`.

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=novashop_db
JWT_SECRET=tu_clave_secreta
```

Configurar los valores según la instalación local de MySQL y establecer una clave secreta propia para JWT.

**Importante:** el archivo `.env` contiene información privada y no debe publicarse en el repositorio.

## Ejecución

### Iniciar el backend en desarrollo

Desde `novashop-backend`:

```bash
npm run dev
```

### Iniciar el backend en modo normal

```bash
npm start
```

La API estará disponible en:

```text
http://localhost:3000
```

### Ejecutar el frontend

Abrir `frontend/index.html` en un navegador o utilizar una extensión como Live Server desde Visual Studio Code.

El backend debe estar en ejecución para que el frontend pueda realizar solicitudes a la API.

## Pruebas

Se recomienda utilizar Postman para verificar los servicios y comprobar:

- Registro de usuarios con datos válidos e inválidos.
- Inicio de sesión con credenciales correctas e incorrectas.
- Acceso a rutas protegidas sin token.
- Rechazo de tokens inválidos o expirados.
- Verificación de permisos según el rol.
- Operaciones CRUD de productos.
- Consulta de categorías.

## Seguridad

- Las contraseñas se almacenan mediante hash con bcryptjs.
- Los tokens JWT tienen un tiempo de expiración.
- Las rutas protegidas requieren autenticación.
- Los permisos se verifican mediante roles.
- Las credenciales y claves secretas se configuran mediante variables de entorno.

## Licencia

ISC.