const router=require('express').Router(),c=require('../controllers/publicController')
router.get('/projects',c.projects);router.get('/projects/:id',c.project)
router.get('/testimonials',c.testimonials);router.get('/blogs',c.blogs);router.get('/blogs/:slug',c.blog)
module.exports=router
