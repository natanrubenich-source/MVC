const pool = require('../config/db');

const Editora = {
    async getAll(){
        const result = await pool.query('SELECT * FROM editora ORDER BY id_editora');
        return result.rows;
    }
};

module.exports = Editora;