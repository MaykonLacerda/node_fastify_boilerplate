import 'dotenv/config';
import { env } from './shared/config/env';
import app from './server';

app.listen({
  host: env.HOST,
  port: env.PORT,
})
  .then(() => {
    app.log.info(`🚀 Server started at http://${env.HOST}:${env.PORT}`);
  })
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
