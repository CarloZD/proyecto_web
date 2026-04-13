const router = require('express').Router();

router.get('/', (req, res) => {
    res.render('index', { titulo: 'Inicio' });
});

router.get('/nosotros', (req, res) => {
    res.render('nosotros', { titulo: 'Nosotros' });
});

router.get('/servicios', (req, res) => {
    res.render('servicios', { titulo: 'Servicios' });
});

module.exports = router;