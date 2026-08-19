const express = require('express');
const cors = require('cors');

const db = require('./database/db')

const api = express();

api.use(express.json())
api.use(cors())

api.get('/', (req, res) => {
    res.send('The wrongs API: track injustice')
})

api.get('/wrongs', async (req, res) => {
    const data = await db.query('SELECT * FROM wrong;')
    res.send(data.rows)
})

api.get('/people/:id', async (req, res) => {
    const id = parseInt(req.params.id)

    const data = await db.query("SELECT * FROM person WHERE person_id = $1;", [id])

    res.send(data.rows[0])
})

api.post('/people', async (req, res) => {
    const name = req.body.name
    const data = await db.query(`INSERT INTO person(person_name) VALUES ($1);`, [name])
    res.send(data.rows)
})

api.patch('/people', async (req, res) => {
    const id = parseInt(req.body.id)
    const name = req.body.name
    const data = await db.query(`UPDATE person SET person_name = $1 WHERE person_id = $2;`, [name, id])
    res.send(data.rows)
})

api.delete('/people/:id', async (req, res) => {
    const id = parseInt(req.params.id)
    const data = await db.query(`DELETE FROM person WHERE person_id = $1`, [id])
    const data2 = await db.query('SELECT * FROM person')
    res.send(data2.rows)
})


module.exports = api;