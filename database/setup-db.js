const fs = require('fs') // fs is to read files
require('dotenv').config()

const sql = fs.readFileSync(__dirname + '/setup.sql').toString()

const db = require('./db')

db.query(sql)
    .then(data => console.log('Set-up complete'))
    .catch(error => console.log(error))