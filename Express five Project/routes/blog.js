const express = require('express');
const path = require('path');
const router = express.Router();
const blogs = require('../data/blogs');

router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../templates/index.html')); 
});

router.get('/blog', (req, res) => {
    // blogs.forEach((blog, blogHome) => {
    //     console.log(`Blog ${blogHome + 1}: ${blog.title}\nContent: ${blog.content}\n`);
    // });
    res.sendFile(path.join(__dirname, '../templates/blogHome.html')); 
});



// Dynamic route for individual blog posts
    
router.get('/blogpost/:slug', (req, res) => {
    
    myBlog=blogs.filter((e) => {
       return e.slug==req.params.slug
    })
    console.log(myBlog);
    res.sendFile(path.join(__dirname, '../templates/blogPage.html')); 
});



module.exports = router;