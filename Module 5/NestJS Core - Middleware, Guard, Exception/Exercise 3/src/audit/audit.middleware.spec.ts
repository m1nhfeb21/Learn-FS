import { AuditMiddleware } from './audit.middleware.js';

describe('AuditMiddleware', () => {
  it('should be defined', () => {
    expect(new AuditMiddleware()).toBeDefined();
  });
});
