-- SCRIPT DE CONFIGURACIÓN PARA SUPABASE
-- Copia y pega este código en el SQL Editor de tu Dashboard de Supabase

-- 1. Tabla de Inmuebles
CREATE TABLE IF NOT EXISTS inmuebles (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    referencia TEXT UNIQUE,
    fecha_alta TEXT,
    tipo TEXT,
    operacion TEXT,
    provincia TEXT,
    superficie TEXT,
    precio_venta NUMERIC,
    vendedor TEXT,
    estado TEXT DEFAULT 'disponible',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Tabla de Clientes
CREATE TABLE IF NOT EXISTS clientes (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    nombre TEXT,
    dni TEXT UNIQUE,
    telefono TEXT,
    email TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tabla de Ventas
CREATE TABLE IF NOT EXISTS ventas (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    property_ref TEXT REFERENCES inmuebles(referencia),
    client_id BIGINT REFERENCES clientes(id),
    seller_email TEXT,
    sale_date TEXT,
    final_price NUMERIC,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Habilitar Seguridad de Filas (RLS) - Configuración para desarrollo abierto
ALTER TABLE inmuebles ENABLE ROW LEVEL SECURITY;
ALTER TABLE clientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE ventas ENABLE ROW LEVEL SECURITY;

-- Políticas para permitir acceso público (anon) en esta fase de migración
CREATE POLICY "Acceso total inmuebles" ON inmuebles FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "Acceso total clientes" ON clientes FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "Acceso total ventas" ON ventas FOR ALL TO anon USING (true) WITH CHECK (true);

-- 5. Índices para mejorar velocidad de búsqueda
CREATE INDEX IF NOT EXISTS idx_inmuebles_provincia ON inmuebles(provincia);
CREATE INDEX IF NOT EXISTS idx_inmuebles_tipo ON inmuebles(tipo);
CREATE INDEX IF NOT EXISTS idx_ventas_ref ON ventas(property_ref);
