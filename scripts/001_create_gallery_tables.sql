-- Crear tabla para la galería de fotos
CREATE TABLE IF NOT EXISTS gallery_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  filename TEXT NOT NULL,
  original_name TEXT NOT NULL,
  file_type TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  blob_url TEXT NOT NULL,
  uploaded_by TEXT NOT NULL, -- 'elvis' o 'francesca'
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear tabla para comentarios en la galería
CREATE TABLE IF NOT EXISTS gallery_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gallery_item_id UUID NOT NULL REFERENCES gallery_items(id) ON DELETE CASCADE,
  author TEXT NOT NULL, -- 'elvis' o 'francesca'
  comment TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear tabla para el chat
CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender TEXT NOT NULL, -- 'elvis' o 'francesca'
  message TEXT,
  message_type TEXT NOT NULL DEFAULT 'text', -- 'text', 'image', 'video', 'sticker', 'location'
  file_url TEXT, -- para archivos multimedia
  file_name TEXT,
  location_data JSONB, -- para ubicaciones
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear tabla para notas
CREATE TABLE IF NOT EXISTS love_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author TEXT NOT NULL, -- 'elvis' o 'francesca'
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT, -- imagen opcional para la nota
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índices para mejor rendimiento
CREATE INDEX IF NOT EXISTS idx_gallery_items_uploaded_at ON gallery_items(uploaded_at DESC);
CREATE INDEX IF NOT EXISTS idx_gallery_comments_item_id ON gallery_comments(gallery_item_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_created_at ON chat_messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_love_notes_created_at ON love_notes(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_love_notes_author ON love_notes(author);

-- Habilitar Row Level Security (aunque no usaremos auth tradicional, es buena práctica)
ALTER TABLE gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE love_notes ENABLE ROW LEVEL SECURITY;

-- Crear políticas permisivas para permitir acceso completo (ya que usamos contraseña personalizada)
CREATE POLICY "Allow all operations on gallery_items" ON gallery_items FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on gallery_comments" ON gallery_comments FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on chat_messages" ON chat_messages FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on love_notes" ON love_notes FOR ALL USING (true) WITH CHECK (true);
