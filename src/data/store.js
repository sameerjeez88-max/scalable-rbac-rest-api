/**
 * @project Scalable RBAC RESTful API
 * @author Rana Yasir Mahy Ud Din (https://ranayasir.unaux.com/)
 */

const bcrypt = require('bcryptjs');

const users = [
  {
    id: 1,
    name: 'Rana Yasir Mahy Ud Din',
    email: 'admin@example.com',
    password: bcrypt.hashSync('Admin@123', 10),
    role: 'admin'
  },
  {
    id: 2,
    name: 'Project Manager',
    email: 'manager@example.com',
    password: bcrypt.hashSync('Manager@123', 10),
    role: 'manager'
  },
  {
    id: 3,
    name: 'Standard User',
    email: 'user@example.com',
    password: bcrypt.hashSync('User@123', 10),
    role: 'user'
  }
];

const projects = [
  {
    id: 101,
    title: 'Enterprise E-Commerce Platform',
    status: 'In Progress',
    budget: 2500,
    owner: 'Rana Yasir Mahy Ud Din'
  },
  {
    id: 102,
    title: 'AI Automated Calling Workflow',
    status: 'Completed',
    budget: 1800,
    owner: 'System Architect'
  }
];

module.exports = { users, projects };