const express = require('express');
const router = express.Router();
const path = require('path');
const blogs = require('../data/blogs');


router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../templates/index.html'));
    // res.render('home');
});

// router.get('/blog', (req, res) => {
//     res.render('about');
// });

module.exports = router;