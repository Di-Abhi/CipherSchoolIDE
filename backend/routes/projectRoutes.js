const express = require('express');
const {
    saveProject,
    getProjectById,
    getAllProjects
} = require('../controllers/projectController');

const router = express.Router();

router.post('/',saveProject);
router.get('/:id',getProjectById);
router.get('/',getAllProjects);

module.exports = router;