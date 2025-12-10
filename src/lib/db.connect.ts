import config from 'config';
import { Sequelize } from 'sequelize';

const sequelize = new Sequelize({
    dialect: 'postgres',
    username: config.get('DB_USER') as string,
    password: config.get('DB_PASS') as string,
    database: config.get('DB_NAME') as string,
    host: config.get('DB_HOST') as string,
    port: Number(config.get('DB_PORT') as number | string),
    logging: false
});

const dbConnect = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected…');

        await sequelize.sync({ alter: true });
    } catch (err) {
        const e = err as Error;
        console.error('Database connection error:', e.message);
        throw e;
    }
};

export {sequelize, dbConnect};
