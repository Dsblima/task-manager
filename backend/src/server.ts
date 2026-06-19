import { createApp } from './app.js';
import { AppDataSource } from './database/data-source.js';

async function bootstrap(): Promise<void> {
  await AppDataSource.initialize();
  
  const port = Number(process.env.PORT ?? '3001');
  const app = createApp();

  app.listen(port, () => {
    console.log(`TaskFlow API listening on port ${port}`);
  });
}

void bootstrap();

