const AuditLog = require('../models/AuditLog');

const auditService = {
  async log(req, action, resource, resourceId, details = {}) {
    try {
      await AuditLog.create({
        userId: req.user?._id,
        schoolId: req.user?.schoolId?._id || req.user?.schoolId,
        action,
        resource,
        resourceId,
        details,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent')
      });
    } catch (error) {
      console.error('Audit log error:', error);
    }
  }
};

module.exports = auditService;
