/**
 * @project Scalable RBAC RESTful API
 * @author Rana Yasir Mahy Ud Din (https://ranayasir.unaux.com/)
 */

const express = require('express');
const { projects } = require('../data/store');
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * @swagger
 * /api/projects:
 *   get:
 *     summary: Get all projects (Accessible by Admin, Manager, User)
 *     tags: [Projects (RBAC Protected)]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all projects
 */
router.get('/', authenticate, (req, res) => {
  res.status(200).json({
    success: true,
    requestedBy: req.user,
    count: projects.length,
    data: projects
  });
});

/**
 * @swagger
 * /api/projects:
 *   post:
 *     summary: Create a new project (Admin & Manager only)
 *     tags: [Projects (RBAC Protected)]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, budget]
 *             properties:
 *               title:
 *                 type: string
 *                 example: Custom Laravel CRM
 *               status:
 *                 type: string
 *                 example: Planning
 *               budget:
 *                 type: number
 *                 example: 3200
 *     responses:
 *       201:
 *         description: Project created
 */
router.post('/', authenticate, authorizeRoles('admin', 'manager'), (req, res) => {
  const { title, status, budget } = req.body;

  if (!title || !budget) {
    return res.status(400).json({ success: false, message: 'Title and budget are required.' });
  }

  const newProject = {
    id: projects.length + 101,
    title,
    status: status || 'Pending',
    budget,
    owner: req.user.name
  };

  projects.push(newProject);
  res.status(201).json({ success: true, message: 'Project created successfully.', data: newProject });
});

/**
 * @swagger
 * /api/projects/{id}:
 *   delete:
 *     summary: Delete a project (Admin only)
 *     tags: [Projects (RBAC Protected)]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Project deleted
 */
router.delete('/:id', authenticate, authorizeRoles('admin'), (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = projects.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Project not found.' });
  }

  const deleted = projects.splice(index, 1);
  res.status(200).json({ success: true, message: 'Project deleted by Admin.', data: deleted[0] });
});

module.exports = router;