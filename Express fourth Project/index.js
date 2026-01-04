const express = require('express');
const path = require('path');
const app = express();
const port = 3000;


// middleware to serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, "public")));



// parameterized route

app.get('/hello/:name', (req, res) => {
  res.send('Hello World! ' + req.params.name);
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});