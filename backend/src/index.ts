import express from 'express';
import dotenv from 'dotenv';

dotenv.config({ path: '../.env' });

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'formself-api' });
});

// Agent routes
import personalityRoutes from './routes/personality';
// import editRoutes from './routes/edit';
// import thumbnailRoutes from './routes/thumbnail';
// import titleSeoRoutes from './routes/titleSeo';
// import growthRoutes from './routes/growth';
// import shortsRoutes from './routes/shorts';

app.use('/api/personality', personalityRoutes);

app.listen(PORT, () => {
  console.log(`Formself API running on port ${PORT}`);
});

export default app;
