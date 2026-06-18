import { AppDataSource } from './database/data-source';
import { createApp } from './app';

async function bootstrap(): Promise<void> {
  await AppDataSource.initialize();

  const port = Number(process.env.PORT ?? '3001');
  const app = createApp();

  app.listen(port, () => {
    console.log(`TaskFlow API listening on port ${port}`);
  });
}

void bootstrap();

