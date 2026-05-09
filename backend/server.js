import express from 'express';
import cors from 'cors';
import recipesRouter from './routes/recipes.js';
import reviewsRouter from './routes/reviews.js';

const app = express();
const PORT = 3001;

// Configuration CORS : Autorise ton frontend (Vite) à communiquer avec l'API
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

// Middleware pour parser le JSON (nécessaire pour les POST/PUT)
app.use(express.json());

// Routes
app.use('/api/recipes', recipesRouter);
app.use('/api/reviews', reviewsRouter);

// Route de santé
app.get('/api/health', (_, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString()
    });
});

// Middleware de gestion d'erreurs global (pour éviter que le serveur crash)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Une erreur interne est survenue' });
});

app.listen(PORT, () => {
    console.log(`✅ Backend running on http://localhost:${PORT}`);
});