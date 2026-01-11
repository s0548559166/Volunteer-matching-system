const express = require('express');
const router = express.Router();
const Service = require('../2-bll_service/HelpRequestService')


router.get('/', async (req, res) => {
    res.json(await Service.getAll());
});


router.get('/', async (req, res
) => {
    let arr = req.query;
    const result = await Service.getAll(arr);

    // const result = await Service.filterByLocation(req.params.requestId, req.params.volunteer);
    res.json(result);
});

router.get('/:requestId', async (req, res) => {
    let result = await Service.get(req.params.requestId);

    res.json(result);
});
router.post('/:requestId/:volunteer', async (req, res) => {
    const { requestId, volunteer} = req.params;
    let result = await Service.update(requestId, volunteer);
    res.json(result);
});



module.exports = router;

