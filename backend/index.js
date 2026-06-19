const express = require('express');
const cors = require('cors');
const sql = require('mssql');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Configuración de SQL Server
const sqlConfig = {
  authentication: {
    type: 'default',
    options: {
      userName: process.env.DB_USER || 'sa',
      password: process.env.DB_PASSWORD || 'YourPassword123',
    },
  },
  server: process.env.DB_SERVER || 'localhost',
  database: process.env.DB_NAME || 'mello_scooters',
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
  options: {
    encrypt: true,
    trustServerCertificate: true,
    enableKeepAlive: true,
  },
};

// Conectar a la base de datos
let pool;

async function connectDB() {
  try {
    pool = new sql.ConnectionPool(sqlConfig);
    await pool.connect();
    console.log('✅ Conectado a SQL Server');
  } catch (err) {
    console.error('❌ Error conectando a SQL Server:', err);
    setTimeout(connectDB, 5000);
  }
}

connectDB();

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend funcionando correctamente' });
});

// Ruta para generar facturas
app.post('/api/invoices/generate', async (req, res) => {
  try {
    const { productId, productName, price, quantity = 1, customerEmail = 'cliente@mello.com' } = req.body;

    if (!productId || !productName || !price) {
      return res.status(400).json({ error: 'Faltan datos requeridos' });
    }

    const invoiceId = uuidv4();
    const invoiceDate = new Date();
    const totalAmount = parseFloat(price.replace('$', '')) * quantity;

    // Insertar en la base de datos
    const request = pool.request();
    
    const query = `
      INSERT INTO Facturas (InvoiceID, ProductoID, ProductoNombre, Precio, Cantidad, MontoTotal, Email, FechaCreacion)
      VALUES ('${invoiceId}', ${productId}, '${productName}', '${price}', ${quantity}, ${totalAmount}, '${customerEmail}', GETDATE())
    `;

    await request.query(query);

    console.log(`✅ Factura generada: ${invoiceId}`);

    res.json({
      success: true,
      invoiceId,
      message: 'Factura generada exitosamente',
      downloadUrl: `/api/invoices/download/${invoiceId}`,
      totalAmount,
    });
  } catch (error) {
    console.error('Error generando factura:', error);
    res.status(500).json({ error: 'Error al generar la factura', details: error.message });
  }
});

// Ruta para descargar factura
app.get('/api/invoices/download/:invoiceId', async (req, res) => {
  try {
    const { invoiceId } = req.params;

    const request = pool.request();
    const query = `SELECT * FROM Facturas WHERE InvoiceID = '${invoiceId}'`;
    
    const result = await request.query(query);

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Factura no encontrada' });
    }

    const invoice = result.recordset[0];

    // Aquí puedes generar un PDF o devolver los datos
    res.json({
      success: true,
      invoice,
      message: 'Factura descargada correctamente',
    });
  } catch (error) {
    console.error('Error descargando factura:', error);
    res.status(500).json({ error: 'Error al descargar la factura' });
  }
});

// Ruta para listar todas las facturas
app.get('/api/invoices', async (req, res) => {
  try {
    const request = pool.request();
    const query = `SELECT * FROM Facturas ORDER BY FechaCreacion DESC`;
    
    const result = await request.query(query);

    res.json({
      success: true,
      invoices: result.recordset,
    });
  } catch (error) {
    console.error('Error listando facturas:', error);
    res.status(500).json({ error: 'Error al listar facturas' });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Backend ejecutándose en http://localhost:${PORT}`);
  console.log(`📋 Prueba: http://localhost:${PORT}/api/health`);
});

// Manejo de cierre graceful
process.on('SIGINT', async () => {
  console.log('Cerrando conexiones...');
  await pool.close();
  process.exit(0);
});
