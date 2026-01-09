import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import api from '../services/api'

export default function Groups() {
  const [groups, setGroups] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({ name: '', description: '' })
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    fetchGroups()
  }, [])

  const fetchGroups = async () => {
    try {
      const res = await api.get('/groups')
      setGroups(res.data)
    } catch (error) {
      toast.error('Failed to load groups')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editId) {
        await api.put(`/groups/${editId}`, formData)
        toast.success('Group updated')
      } else {
        await api.post('/groups', formData)
        toast.success('Group created')
      }
      setShowModal(false)
      setFormData({ name: '', description: '' })
      setEditId(null)
      fetchGroups()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save group')
    }
  }

  const handleEdit = (group) => {
    setFormData({ name: group.name, description: group.description || '' })
    setEditId(group._id)
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this group?')) return
    try {
      await api.delete(`/groups/${id}`)
      toast.success('Group deleted')
      fetchGroups()
    } catch (error) {
      toast.error('Failed to delete group')
    }
  }

  if (loading) return <div className="loading">Loading...</div>

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>📋 Groups</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          ➕ Add Group
        </button>
      </div>

      <div className="cards-grid">
        {groups.map(group => (
          <div key={group._id} className="card">
            <h3>{group.name}</h3>
            <p>{group.description || 'No description'}</p>
            <p className="text-muted">👥 Contacts: {group.contactCount || 0}</p>
            <div className="card-actions">
              <button className="btn-sm btn-secondary" onClick={() => handleEdit(group)}>
                ✏️ Edit
              </button>
              <button className="btn-sm btn-danger" onClick={() => handleDelete(group._id)}>
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {groups.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-light)' }}>
          <p>No groups found. Create your first group!</p>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>{editId ? '✏️ Edit Group' : '➕ Add Group'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter group name"
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  rows="3"
                  placeholder="Optional description"
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                  ✖️ Cancel
                </button>
                <button type="submit" className="btn-primary">
                  💾 Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
