/**
 * SMS Service - Handles SMS sending with mock/production mode support
 * Controlled by SMS_MODE environment variable
 */

class SmsService {
  constructor() {
    this.mode = process.env.SMS_MODE || 'MOCK';
  }

  /**
   * Send SMS to a single recipient
   * @param {string} phoneNumber - Recipient phone number
   * @param {string} message - Message content
   * @returns {Promise<{success: boolean, messageId?: string, error?: string}>}
   */
  async sendSms(phoneNumber, message) {
    if (this.mode === 'MOCK') {
      return this._sendMockSms(phoneNumber, message);
    } else if (this.mode === 'PRODUCTION') {
      return this._sendProductionSms(phoneNumber, message);
    } else {
      throw new Error(`Invalid SMS_MODE: ${this.mode}`);
    }
  }

  /**
   * Send SMS to multiple recipients
   * @param {Array<{phoneNumber: string, message: string}>} recipients
   * @returns {Promise<Array<{phoneNumber: string, success: boolean, messageId?: string, error?: string}>>}
   */
  async sendBulkSms(recipients) {
    const results = [];
    for (const recipient of recipients) {
      const result = await this.sendSms(recipient.phoneNumber, recipient.message);
      results.push({ phoneNumber: recipient.phoneNumber, ...result });
    }
    return results;
  }

  /**
   * Mock SMS implementation - simulates sending without actual delivery
   */
  _sendMockSms(phoneNumber, message) {
    return Promise.resolve({
      success: true,
      messageId: `mock_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      gateway: 'mock'
    });
  }

  /**
   * Production SMS implementation - integrate with real SMS gateway
   * TODO: Implement Twilio or other SMS provider integration
   */
  async _sendProductionSms(phoneNumber, message) {
    // TODO: Implement real SMS gateway (Twilio, AWS SNS, etc.)
    throw new Error('Production SMS not configured. Please set up SMS gateway integration.');
  }

  /**
   * Get current SMS mode
   */
  getMode() {
    return this.mode;
  }
}

module.exports = new SmsService();
