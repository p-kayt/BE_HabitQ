export default () => ({
  port: parseInt(process.env.PORT || '4000', 10),
  app: {
    env: process.env.NODE_ENV || 'development',
  },
  defaultConnection: {
    type: 'mysql',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    autoLoadEntities: true,
    synchronize: process.env.NODE_ENV !== 'production',
    migrations: ['dist/migrations/*.js'],
    entities: ['dist/entities/*.js'],
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expirationTime: parseInt(process.env.JWT_EXPIRATION_TIME || '86400000', 10),
  },
});
