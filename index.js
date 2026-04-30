const express = require('express');
const cors = require('cors'); //Esta linea es la chida pra cross origin
const app = express();

app.get('/favicon.ico', (req, res) => res.status(204));

const corsOptions = {
    origin: ['https://tu-app-frontend.onrender.com','http://localhost:3000'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 200 
};

app.use(cors(corsOptions));

// Tus credenciales
const supabaseUrl = process.env.SUPABASE_URL || 'https://tdpzbyouoxnxuzngikin.supabase.co';
const supabaseKey = process.env.SUPABASE_KEY || 'sb_publishable_oT-eHukloJjn98GloN4rfA_Gt7O03kO';

app.get('/', (req, res) => {
  res.send('API funcionando');
});

app.get('/paec', async (req, res) => {
  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/paec`, {
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`
      }
    });

    const data = await response.json();
    res.json(data);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al conectar con Supabase' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});

app.use((req, res) => {
  res.status(404).send('Ruta no encontrada');
});