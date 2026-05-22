import express from 'express';
import {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
} from '../Controllers/CategoryContoller.js';

const router = express.Router();

router.post('/create', createCategory);
router.get('/get', getCategories);
router.get('/get/:id', getCategoryById);
router.put('/update/:id', updateCategory);
router.delete('/delete/:id', deleteCategory);

export default router;
