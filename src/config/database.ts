import { DataSource } from 'typeorm';
import { config } from 'dotenv';

switch (process.env.NODE_ENV) {
  case 'development':
    config({ path: '.env.dev' });
    break;
  case 'production':
    config({ path: '.env.prod' });
    break;
  default:
    config();
}

export const defaultConnection = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '3306', 10),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  migrations: ['src/migrations/2025/*.ts'],
  entities: ['src/entities/*.ts'],
  synchronize: false,
});
