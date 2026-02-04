import express from 'express';
const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', { title: 'Home' })
})

router.get('/contact', (req, res) => {
    res.render('contact', { title: 'Contact' })
})

router.get('/my-project', (req, res) => {
    res.render('my-project', { title: 'My Project' })
})

export default router;