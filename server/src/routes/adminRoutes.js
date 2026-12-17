const router=require('express').Router(),auth=require('../middleware/auth'),c=require('../controllers/adminController')
router.use(auth)
for(const key of ['projects','testimonials','blogs']){
 router.get(`/${key}`,c.list(key));router.post(`/${key}`,c.create(key));router.put(`/${key}/:id`,c.update(key));router.delete(`/${key}/:id`,c.remove(key))
}
router.get('/messages',c.messages);router.patch('/messages/:id/read',c.readMessage);router.delete('/messages/:id',c.deleteMessage)
module.exports=router
