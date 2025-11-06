import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Cargar variables de entorno
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Inicializar el cliente de Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Nuevo endpoint para generar contenido
app.post('/api/generate', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'El prompt es requerido' });
    }

    // Para texto, usa el modelo gemini-pro-latest
    const model = genAI.getGenerativeModel({ model: "gemini-pro-latest"});
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.json({ generated_text: text });
  } catch (error) {
    console.error('Error al generar contenido:', error);
    res.status(500).json({ error: 'Error al conectar con la API de Gemini' });
  }
});

app.listen(port, () => {
  console.log(`Servidor activo en http://0.0.0.0:${port}`);
});
