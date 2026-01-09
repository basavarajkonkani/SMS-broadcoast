const supabase = require('../../config/supabase');

class Message {
  static async create(messageData) {
    const { group_ids = [], ...messageFields } = messageData;
    
    // Create message
    const { data: message, error: messageError } = await supabase
      .from('messages')
      .insert([messageFields])
      .select()
      .single();
    
    if (messageError) throw messageError;
    
    // Add group relations if specified
    if (group_ids.length > 0) {
      const groupRelations = group_ids.map(groupId => ({
        message_id: message.id,
        group_id: groupId
      }));
      
      const { error: groupError } = await supabase
        .from('message_groups')
        .insert(groupRelations);
      
      if (groupError) throw groupError;
    }
    
    return message;
  }

  static async findAll(filters = {}) {
    let query = supabase
      .from('messages')
      .select(`
        *,
        groups:message_groups(
          group:groups(id, name)
        )
      `)
      .order('created_at', { ascending: false })
      .limit(100);
    
    if (filters.status) {
      query = query.eq('status', filters.status);
    }
    
    const { data, error } = await query;
    
    if (error) throw error;
    
    // Transform groups data
    return data.map(message => ({
      ...message,
      group_ids: message.groups?.map(g => g.group) || []
    }));
  }

  static async findById(id) {
    const { data, error } = await supabase
      .from('messages')
      .select(`
        *,
        groups:message_groups(
          group:groups(id, name)
        )
      `)
      .eq('id', id)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error;
    
    if (data) {
      data.group_ids = data.groups?.map(g => g.group) || [];
    }
    
    return data;
  }

  static async updateById(id, updates) {
    const { data, error } = await supabase
      .from('messages')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getStats() {
    const { data: totalMessages, error: messagesError } = await supabase
      .from('messages')
      .select('id', { count: 'exact', head: true });
    
    if (messagesError) throw messagesError;

    const { data: thisMonth, error: monthError } = await supabase
      .from('messages')
      .select('id', { count: 'exact', head: true })
      .gte('created_at', new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString());
    
    if (monthError) throw monthError;

    return {
      totalMessages: totalMessages || 0,
      smsThisMonth: thisMonth || 0
    };
  }
}

module.exports = Message;