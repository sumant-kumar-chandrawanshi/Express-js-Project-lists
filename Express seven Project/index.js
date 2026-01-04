const express= require('express');
const path= require('path');
const app=express();
const port =3000;
// .env file configuration
require('dotenv').config();



// app.use('/', require('./routes/blog'));


// Serve static files from the 'static' directory
app.use(express.static(path.join(__dirname, 'static')));
app.use('/', require(path.join(__dirname, 'routes/blog')));
// app.use('/', require('./routes/blog'));

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
