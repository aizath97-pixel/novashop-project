# NovaShop

NovaShop es una aplicación web orientada a la gestión de procesos comerciales de pequeñas empresas. Su propósito es facilitar la administración de productos, el control de inventario y la consulta de información mediante una interfaz web conectada a una API REST y una base de datos MySQL.

El sistema está diseñado para ser utilizado por personal autorizado de la empresa, mediante dos roles principales: Administrador y Vendedor.

## 1. Descripción general

NovaShop implementa una arquitectura cliente-servidor que permite separar la interfaz de usuario, la lógica de negocio y el almacenamiento de información.

### Funcionalidades implementadas

- Inicio de sesión de usuarios mediante correo electrónico y contraseña.
- Autenticación mediante tokens JSON Web Token (JWT).
- Consulta, registro, actualización y eliminación de productos.
- Consulta de categorías almacenadas en la base de datos.
- Control de acceso a las operaciones según el rol del usuario.
- Persistencia de información mediante MySQL.

### Funcionalidades futuras

- Administración de usuarios desde la interfaz.
- Gestión de ventas.
- Generación de reportes.

Estas funcionalidades se encuentran contempladas para futuras etapas de desarrollo y no forman parte de los módulos integrados actualmente.

## 2. Tecnologías utilizadas

| Componente                         | Tecnología           |
| ---------------------------------- | -------------------- |
| Frontend                           | React 19             |
| Herramienta de desarrollo frontend | Vite 8               |
| Estilos                            | Tailwind CSS 4       |
| Backend                            | Node.js y Express.js |
| Base de datos                      | MySQL                |
| Autenticación                      | JWT y bcryptjs       |
| Pruebas de API                     | Postman              |
| Control de versiones               | Git y GitHub         |

## 3. Arquitectura del sistema

NovaShop utiliza una arquitectura cliente-servidor:

- **Frontend:** presenta la interfaz gráfica y permite la interacción con el usuario.
- **Backend:** recibe las solicitudes HTTP, procesa las operaciones y aplica las reglas de autenticación y autorización.
- **API REST:** permite la comunicación entre el frontend y el backend.
- **Base de datos:** almacena la información de usuarios, roles, productos y categorías.

## 4. Estructura del proyecto

```text
NovaShop-project/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── novashop-backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── app.js
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
└── README.md
```

## 5. Servicios de la API REST

Los servicios del backend están disponibles bajo el prefijo `/api`.

### Autenticación

| Método | Endpoint          | Descripción                                                        |
| ------ | ----------------- | ------------------------------------------------------------------ |
| POST   | `/api/auth/login` | Verifica las credenciales e inicia sesión, generando un token JWT. |

El registro público de usuarios no se encuentra habilitado. El acceso está destinado exclusivamente a cuentas con rol Administrador o Vendedor.

### Productos

| Método | Endpoint            | Descripción                                 |
| ------ | ------------------- | ------------------------------------------- |
| GET    | `/api/products`     | Consulta los productos registrados.         |
| POST   | `/api/products`     | Registra un producto.                       |
| PUT    | `/api/products/:id` | Actualiza un producto por su identificador. |
| DELETE | `/api/products/:id` | Elimina un producto por su identificador.   |

### Categorías

| Método | Endpoint          | Descripción                          |
| ------ | ----------------- | ------------------------------------ |
| GET    | `/api/categories` | Consulta las categorías registradas. |

## 6. Autenticación y control de acceso

La API utiliza JSON Web Token (JWT) para autenticar a los usuarios y middleware de autorización para restringir el acceso a las operaciones.

Las solicitudes protegidas requieren un token válido mediante el encabezado HTTP:

```http
Authorization: Bearer <token>
```

### Roles del sistema

| Rol           | Identificador | Permisos                                                                     |
| ------------- | ------------: | ---------------------------------------------------------------------------- |
| Administrador |             1 | Consultar, registrar, actualizar y eliminar productos. Consultar categorías. |
| Vendedor      |             2 | Consultar, registrar y actualizar productos. Consultar categorías.           |
| Cliente       |             3 | Sin acceso al sistema operativo de NovaShop.                                 |

Las cuentas de Cliente no pueden iniciar sesión ni obtener un token de acceso.

## 7. Requisitos del sistema

- Node.js y npm.
- MySQL.
- Navegador web moderno.
- Visual Studio Code (recomendado).
- Postman (recomendado para probar la API).

## 8. Instalación y configuración

### 8.1. Clonar el repositorio

```bash
git clone https://github.com/aizath97-pixel/novashop-project.git
cd novashop-project
```

### 8.2. Configurar el backend

Ingresar al directorio del backend:

```bash
cd novashop-backend
npm install
```

### 8.3. Configurar la base de datos

Crear la base de datos MySQL denominada `novashop_db` y disponer de las tablas requeridas por la aplicación.

La estructura de la base de datos debe estar creada previamente antes de ejecutar el backend.

### 8.4. Configurar las variables de entorno

Crear un archivo `.env` dentro de `novashop-backend`, tomando como referencia el archivo `.env.example`.

Configurar los valores correspondientes a la conexión de MySQL y la clave secreta JWT.

Ejemplo:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=novashop_db
JWT_SECRET=tu_clave_secreta
```

Los valores deben adaptarse a la configuración local de cada entorno.

**Importante:** el archivo `.env` contiene información privada y no debe publicarse en el repositorio.

### 8.5. Configurar el frontend

Desde la raíz del proyecto:

```bash
cd frontend
npm install
```

## 9. Ejecución del sistema

### 9.1. Iniciar el backend

Desde el directorio `novashop-backend`:

```bash
npm run dev
```

El servidor estará disponible en:

```text
http://localhost:3000
```

### 9.2. Iniciar el frontend

Desde el directorio `frontend`:

```bash
npm run dev
```

Vite proporcionará la dirección local para acceder a la aplicación desde el navegador.

El backend debe estar ejecutándose para que el frontend pueda comunicarse con la API.

## 10. Pruebas funcionales

Las pruebas de los servicios se realizan mediante Postman, verificando la comunicación con la API y el comportamiento de los permisos.

Entre las comprobaciones realizadas se encuentran:

- Inicio de sesión de Administradores y Vendedores.
- Rechazo del inicio de sesión de cuentas Cliente.
- Verificación de la deshabilitación del endpoint de registro público.
- Consulta de categorías según los permisos del usuario.
- Verificación de los permisos de acceso a los servicios de productos.

Los resultados detallados de las pruebas de integración se documentan en el informe de la evidencia correspondiente.

## 11. Seguridad

- Las contraseñas se almacenan mediante hash con bcryptjs.
- Los tokens JWT cuentan con un tiempo de expiración.
- Las rutas protegidas requieren autenticación.
- Los permisos se verifican mediante middleware de autorización por roles.
- Las credenciales y claves secretas se administran mediante variables de entorno.

## 12. Control de versiones

El código fuente del proyecto se encuentra alojado en GitHub:

https://github.com/aizath97-pixel/novashop-project

La rama principal de desarrollo es `main`.

## 13. Licencia

ISC.
