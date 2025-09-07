const router = require('express').Router();
const ctrl = require('../controllers/items.controller');
const validate = require('../middlewares/validate.middleware');
const { createItemSchema, updateItemSchema } = require('../schemas/item.schema');

router.get('/', ctrl.list);
router.post('/', validate(createItemSchema), ctrl.create);
router.patch('/:id', validate(updateItemSchema), ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;
