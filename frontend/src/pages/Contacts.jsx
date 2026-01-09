import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import api from '../services/api'

export default function Contacts() {
  const [contacts, setContacts] = useState([])
  const [groups, setGroups] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({ name: '', phone_number: '', group_ids: [] })
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [contactsRes, groupsRes] = await Promise.all([
        api.get('/contacts'),
        api.get('/groups')
      ])
      setContacts(contactsRes.data)
      setGroups(groupsRes.data)
    } catch (error) {
      toast.error('Failed to load contacts')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editId) {
        await api.put(`/contacts/${editId}`, formData)
        toast.success('Contact updated')
      } else {
        await api.post('/contacts', formData)
        toast.success('Contact created')
      }
      setShowModal(false)
      setFormData({ name: '', phone_number: '', group_ids: [] })
      setEditId(null)
      fetchData()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save contact')
    }
  }

  const handleEdit = (contact) => {
    setFormData({
      name: contact.name || '',
      phone_number: contact.phone_number,
      group_ids: contact.group_ids?.map(g => g._id || g) || []
    })
    setEditId(contact._id)
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this contact?')) return
    try {
      await api.delete(`/contacts/${id}`)
      toast.success('Contact deleted')
      fetchData()
    } catch (error) {
      toast.error('Failed to delete contact')
    }
  }

  if (loading) return <div className="loading">Loading...</div>

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>👥 Contacts</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          ➕ Add Contact
        </button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone Number</th>
              <th>Groups</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map(contact => (
              <tr key={contact._id}>
                <td data-label="Name">{contact.name || '-'}</td>
                <td data-label="Phone Number">{contact.phone_number}</td>
                <td data-label="Groups">
                  {contact.group_ids?.map(g => g.name).join(', ') || '-'}
                </td>
                <td data-label="Actions">
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button className="btn-sm btn-secondary" onClick={() => handleEdit(contact)}>
                      ✏️ Edit
                    </button>
                    <button className="btn-sm btn-danger" onClick={() => handleDelete(contact._id)}>
                      🗑️ Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {contacts.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-light)' }}>
            <p>No contacts found. Add your first contact!</p>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>{editId ? 'Edit Contact' : 'Add Contact'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name (Optional)</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone_number}
                  onChange={e => setFormData({ ...formData, phone_number: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Groups</label>
                <select
                  multiple
                  value={formData.group_ids}
                  onChange={e => setFormData({ 
                    ...formData, 
                    group_ids: Array.from(e.target.selectedOptions, opt => opt.value)
                  })}
                >
                  {groups.map(group => (
                    <option key={group._id} value={group._id}>{group.name}</option>
                  ))}
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
