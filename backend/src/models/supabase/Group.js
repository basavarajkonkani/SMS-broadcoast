const supabase = require('../../config/supabase');

class Group {
  static async create(groupData) {
    const { data, error } = await supabase
      .from('groups')
      .insert([groupData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async findAll() {
    const { data, error } = await supabase
      .from('groups')
      .select(`
        *
      `)
      .eq('is_active', true)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    
    // Get contact count for each group
    const groupsWithCount = await Promise.all(
      data.map(async (group) => {
        const contactCount = await this.getContactCount(group.id);
        return { ...group, contactCount };
      })
    );
    
    return groupsWithCount;
  }

  static async findById(id) {
    const { data, error } = await supabase
      .from('groups')
      .select('*')
      .eq('id', id)
      .eq('is_active', true)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  }

  static async updateById(id, updates) {
    const { data, error } = await supabase
      .from('groups')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async deleteById(id) {
    const { data, error } = await supabase
      .from('groups')
      .update({ is_active: false })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getContactCount(groupId) {
    const { count, error } = await supabase
      .from('contact_groups')
      .select('*', { count: 'exact', head: true })
      .eq('group_id', groupId);
    
    if (error) throw error;
    return count;
  }
}

module.exports = Group;