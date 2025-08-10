const { Model } = require('objection');
const knex = require('../db/knex');

Model.knex(knex);

class User extends Model {
    static get tableName() {
        return 'users';  // ez az adatbázis tábla neve
    }

    static get idColumn() {
        return 'id'; // ha más az elsődleges kulcs, állítsd be
    }

    // opcionálisan: define schema vagy validáció
}

module.exports = User;