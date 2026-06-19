# Backend - Mello Scooters

Backend de Node.js/Express para generar facturas en SQL Server.

## 🚀 Instalación Rápida

### 1. Requisitos previos
- Node.js 14+ instalado
- SQL Server 2019+ instalado y ejecutándose
- npm o yarn

### 2. Clonar/Copiar dependencias
```bash
cd backend
npm install
```

### 3. Configurar base de datos

#### Opción A: Usando SQL Server Management Studio (SSMS)
1. Abre SSMS
2. Ejecuta el script `database.sql` para crear la BD y tabla

#### Opción B: Usando línea de comandos (sqlcmd)
```bash
sqlcmd -S localhost -U sa -P YourPassword123 -i database.sql
```

### 4. Configurar variables de entorno

Copia `.env.example` a `.env` y actualiza los valores:

```bash
cp .env.example .env
```

Edita `.env` con tus credenciales de SQL Server:
```
DB_SERVER=localhost
DB_USER=sa
DB_PASSWORD=TuContraseña
DB_NAME=mello_scooters
PORT=3000
```

### 5. Iniciar el servidor

**Desarrollo (con auto-reload):**
```bash
npm run dev
```

**Producción:**
```bash
npm start
```

El servidor debe mostrar:
```
✅ Conectado a SQL Server
🚀 Backend ejecutándose en http://localhost:3000
📋 Prueba: http://localhost:3000/api/health
```

## 📋 Endpoints

### Generar Factura
**POST** `/api/invoices/generate`

Payload:
```json
{
  "productId": 1,
  "productName": "Mello One",
  "price": "$29.99",
  "quantity": 1,
  "customerEmail": "cliente@mello.com"
}
```

Respuesta:
```json
{
  "success": true,
  "invoiceId": "uuid-aqui",
  "message": "Factura generada exitosamente",
  "downloadUrl": "/api/invoices/download/uuid-aqui",
  "totalAmount": 29.99
}
```

### Descargar Factura
**GET** `/api/invoices/download/:invoiceId`

### Listar Facturas
**GET** `/api/invoices`

### Health Check
**GET** `/api/health`

## 🔗 Conectar con la App Expo

En `login23/.env.local` (crear si no existe):
```
EXPO_PUBLIC_API_URL=http://localhost:3000
```

Para teléfono/emulador:
```
EXPO_PUBLIC_API_URL=http://192.168.X.X:3000
```
(Reemplaza X.X con tu IP local)

## 🐛 Solución de problemas

### "Error conectando a SQL Server"
- Verifica que SQL Server esté ejecutándose
- Revisa credenciales en `.env`
- Prueba la conexión con SSMS

### "Error inserting invoice"
- Asegúrate de que la tabla `Facturas` existe
- Ejecuta nuevamente `database.sql`

### "CORS error"
- El backend incluye CORS para `localhost`
- Para producción, actualiza la URL en `index.js`

## 📝 Notas
- Las facturas se guardan en SQL Server con ID único (UUID)
- Todos los endpoints retornan JSON
- Los errores incluyen detalles para debugging
