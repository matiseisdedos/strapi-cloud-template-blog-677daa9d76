'use strict';
module.exports = {
  routes: [
    { method: 'GET', path: '/landing', handler: 'landing.find', config: { policies: [] } },
    { method: 'PUT', path: '/landing', handler: 'landing.update', config: { policies: [] } }
  ]
};
