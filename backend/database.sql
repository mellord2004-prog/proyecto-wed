-- Script para crear la base de datos y tabla de facturas en SQL Server

-- Crear base de datos
CREATE DATABASE mello_scooters;
GO

USE mello_scooters;
GO

-- Crear tabla de facturas
CREATE TABLE Facturas (
    Id INT PRIMARY KEY IDENTITY(1,1),
    InvoiceID NVARCHAR(50) UNIQUE NOT NULL,
    ProductoID INT NOT NULL,
    ProductoNombre NVARCHAR(100) NOT NULL,
    Precio NVARCHAR(20) NOT NULL,
    Cantidad INT DEFAULT 1,
    MontoTotal DECIMAL(10, 2) NOT NULL,
    Email NVARCHAR(100),
    Estado NVARCHAR(20) DEFAULT 'Pendiente',
    FechaCreacion DATETIME DEFAULT GETDATE(),
    FechaActualizacion DATETIME DEFAULT GETDATE()
);

-- Crear índice para búsquedas rápidas
CREATE INDEX idx_invoice_id ON Facturas(InvoiceID);
CREATE INDEX idx_producto_id ON Facturas(ProductoID);
CREATE INDEX idx_fecha ON Facturas(FechaCreacion);

-- Insertar datos de prueba
INSERT INTO Facturas (InvoiceID, ProductoID, ProductoNombre, Precio, Cantidad, MontoTotal, Email)
VALUES 
    ('INV-001', 1, 'Mello One', '$29.99', 1, 29.99, 'test@mello.com'),
    ('INV-002', 2, 'Mello Pro', '$49.99', 2, 99.98, 'test@mello.com');

-- Verificar datos
SELECT * FROM Facturas;
