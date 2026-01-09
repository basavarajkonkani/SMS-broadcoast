const supabase = require('../../config/supabase');

class Contact {
  static async create(contactData) {
    const { name, phone_number, group_ids = [] } = contactData;
    
    // Create contact
    const { data: contact, error: contactError } = await supabase
      .from('contacts')
      .insert([{ name, phone_number }])
      .select()
      .single();
    
    if (contactError) throw contactError;
    
    // Add to groups if specified
    if (group_ids.length > 0) {
      const groupRelations = group_ids.map(groupId => ({
        contact_id: contact.id,
        group_id: groupId
      }));
      
      const { error: groupError } = await supabase
        .from('contact_groups')
        .insert(groupRelations);
      
      if (groupError) throw groupError;
    }
    
    return contact;
  }

  static async findAll() {
    const { data, error } = await supabase
      .from('contacts')
      .select(`
        *,
        groups:contact_groups(
          group:groups(id, name)
        )
      `)
      .eq('is_active', true)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    
    // Transform groups data
    return data.map(contact => ({
      ...contact,
      group_ids: contact.groups?.map(g => g.group) || []
    }));
  }

  static async findById(id) {
    const { data, error } = await supabase
      .from('contacts')
      .select(`
        *,
        groups:contact_groups(
          group:groups(id, name)
        )
      `)
      .eq('id', id)
      .eq('is_active', true)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error;
    
    if (data) {
      data.group_ids = data.groups?.map(g => g.group) || [];
    }
    
    return data;
  }

  static async findByGroupIds(groupIds) {
    if (!groupIds || groupIds.length === 0) {
      // Return all active contacts if no groups specified
      const { data, error } = await supabase
        .from('contacts')
        .select('id, phone_number')
        .eq('is_active', true);
      
      if (error) throw error;
      return data;
    }

    const { data, error } = await supabase
      .from('contacts')
      .select(`
        id,
        phone_number,
        contact_groups!inner(group_id)
      `)
      .eq('is_active', true)
      .in('contact_groups.group_id', groupIds);
    
    if (error) throw error;
    return data;
  }

  static async countByGroupIds(groupIds) {
    if (!groupIds || groupIds.length === 0) {
      // Count all active contacts
      const { count, error } = await supabase
        .from('contacts')
        .select('*', { count: 'exact', head: true })
        .eq('is_active', true);
      
      if (error) throw error;
      return count;
    }

    const { count, error } = await supabase
      .from('contacts')
      .select(`
        id,
        contact_groups!inner(group_id)
      `, { count: 'exact', head: true })
      .eq('is_active', true)
      .in('contact_groups.group_id', groupIds);
    
    if (error) throw error;
    return count;
  }

  static async updateById(id, updates) {
    const { group_ids, ...contactUpdates } = updates;
    
    // Update contact
    const { data: contact, error: contactError } = await supabase
      .from('contacts')
      .update(contactUpdates)
      .eq('id', id)
      .select()
      .single();
    
    if (contactError) throw contactError;
    
    // Update groups if specified
    if (group_ids !== undefined) {
      // Remove existing group relations
      await supabase
        .from('contact_groups')
        .delete()
        .eq('contact_id', id);
      
      // Add new group relations
      if (group_ids.length > 0) {
        const groupRelations = group_ids.map(groupId => ({
          contact_id: id,
          group_id: groupId
        }));
        
        const { error: groupError } = await supabase
          .from('contact_groups')
          .insert(groupRelations);
        
        if (groupError) throw groupError;
      }
    }
    
    return contact;
  }

  static async deleteById(id) {
    const { data, error } = await supabase
      .from('contacts')
      .update({ is_active: false })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
}

module.exports = Contact;