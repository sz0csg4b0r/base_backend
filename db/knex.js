const knex = require('knex');

const knexInstance = knex({
    client: 'mysql2',
    connection: {
        host: 'localhost',   // vagy .env-ből olvasd
        user: 'root',
        password: '',
        database: 'test2',
    },
});

module.exports = knexInstance;