const express = require('express');
const router = express.Router();
const Service = require('../2-bll_service/VolunteersService');
const volunteer = require('../data/volunteer');

router.get('/:volunteerId', async (req, res) => {
    let result = await Service.get(req.params.volunteerId);
    res.json(result);
});
// router.post('/', (req, res) => {
//     let newCategory = req.body;
//     newCategory.id = Math.max(...volunteer.map(cat => cat.id)) + 1;
//     volunteer.push(newCategory);
//     res.status(201).json(newCategory);
// });

module.exports = router;
