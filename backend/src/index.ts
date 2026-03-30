import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config({ path: '../.env' });

const app = express();
const PORT = process.env.PORT || 3000;

// Allow requests from the Angular dev server
app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'formself-api' });
});

// Agent routes
import personalityRoutes from './routes/personality';
import uploadRoutes from './routes/upload';
import analyzeRoutes from './routes/analyze';
// import editRoutes from './routes/edit';
// import thumbnailRoutes from './routes/thumbnail';
// import titleSeoRoutes from './routes/titleSeo';
// import growthRoutes from './routes/growth';
// import shortsRoutes from './routes/shorts';

app.use('/api/personality', personalityRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/analyze', analyzeRoutes);

app.listen(PORT, () => {
  console.log(`Formself API running on port ${PORT}`);
});

export default app;
