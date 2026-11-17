/**
 * @project Scalable RBAC RESTful API
 * @author Rana Yasir Mahy Ud Din (https://ranayasir.unaux.com/)
 */

const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Scalable RBAC RESTful API',
      version: '1.0.0',
      description:
        'Enterprise-ready REST API featuring JWT Authentication, Role-Based Access Control (RBAC), Rate Limiting, and Helmet Security. Engineered by Rana Yasir Mahy Ud Din.',
      contact: {
        name: 'Rana Yasir Mahy Ud Din',
        url: 'https://ranayasir.unaux.com/'
      }
    },
    servers: [
      {
        url: 'http://localhost:4000',
        description: 'Local Development Server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  },
  apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);
module.exports = swaggerSpec;