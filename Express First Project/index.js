const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World! ii')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

// 'use strict'

// var express = require('../../');

// var app = module.exports = express()

// app.get('/', function(req, res){
//   res.send('Hello World');
// });

// /* istanbul ignore next */
// if (!module.parent) {
//   app.listen(3000);
//   console.log('Express started on port 3000');
// }