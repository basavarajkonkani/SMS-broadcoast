const supabase = require('../../config/supabase');

class SmsLog {
  static async create(logData) {
    const { data, error } = await supabase
      .from('sms_logs')
      .insert([logData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async findByMessageId(messageId) {
    const { data, error } = await supabase
      .from('sms_logs')
      .select(`
        *,
        contact:contacts(id, name, phone_number)
      `)
      .eq('message_id', messageId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  }

  static async findAll(filters = {}) {
    let query = supabase
      .from('sms_logs')
      .select(`
        *,
        contact:contacts(id, name, phone_number),
        message:messages(id, content)
      `)
      .order('created_at', { ascending: false })
      .limit(1000);
    
    if (filters.status) {
      query = query.eq('status', filters.status);
    }
    
    if (filters.phoneNumber) {
      query = query.eq('phone_number', filters.phoneNumber);
    }
    
    const { data, error } = await query;
    
    if (error) throw error;
    return data;
  }

  static async updateById(id, updates) {
    const { data, error } = await supabase
      .from('sms_logs')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getDeliveryStats(messageId) {
    const { data, error } = await supabase
      .from('sms_logs')
      .select('status')
      .eq('message_id', messageId);
    
    if (error) throw error;
    
    const stats = {
      delivered: 0,
      failed: 0,
      pending: 0,
      sent: 0
    };
    
    data.forEach(log => {
      stats[log.status] = (stats[log.status] || 0) + 1;
    });
    
    return stats;
  }
}

module.exports = SmsLog;