import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import api from '../services/api'

export default function SendSMS() {
  const [groups, setGroups] = useState([])
  const [formData, setFormData] = useState({ content: '', groupIds: [] })
  const [recipientCount, setRecipientCount] = useState(0)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    fetchGroups()
  }, [])

  useEffect(() => {
    if (formData.groupIds.length > 0) {
      fetchRecipientCount()
    } else {
      setRecipientCount(0)
    }
  }, [formData.groupIds])

  const fetchGroups = async () => {
    try {
      const res = await api.get('/groups')
      setGroups(res.data)
    } catch (error) {
      toast.error('Failed to load groups')
    }
  }

  const fetchRecipientCount = async () => {
    try {
      const res = await api.get('/messages/recipient-count', {
        params: { groupIds: formData.groupIds.join(',') }
      })
      setRecipientCount(res.data.count)
    } catch (error) {
      console.error('Failed to fetch recipient count')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.content.trim()) {
      toast.error('Message content is required')
      return
    }
    if (formData.groupIds.length === 0) {
      toast.error('Select at least one group')
      return
    }

    setSending(true)
    try {
      const res = await api.post('/messages/send', formData)
      toast.success(`Message sent to ${res.data.recipientCount} contacts`)
      setFormData({ content: '', groupIds: [] })
      setRecipientCount(0)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send message')
    } finally {
      setSending(false)
    }
  }

  const charCount = formData.content.length
  const maxChars = 480

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>📱 Send SMS</h1>
      </div>

      <div className="send-sms-container">
        <form onSubmit={handleSubmit} className="sms-form">
          <div className="form-group">
            <label>Message Content *</label>
            <textarea
              value={formData.content}
              onChange={e => setFormData({ ...formData, content: e.target.value })}
              placeholder="Type your message here..."
              rows="6"
              maxLength={maxChars}
              required
              style={{ resize: 'vertical', minHeight: '120px' }}
            />
            <div className="char-counter">
              {charCount} / {maxChars} characters
            </div>
          </div>

          <div className="form-group">
            <label>Select Groups * ({groups.length} available)</label>
            <div className="checkbox-group">
              {groups.length === 0 ? (
                <p style={{ textAlign: 'center', color: 'var(--text-light)', padding: '20px' }}>
                  No groups available. Create groups first.
                </p>
              ) : (
                groups.map(group => (
                  <label key={group.id || group._id} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.groupIds.includes(group.id || group._id)}
                      onChange={e => {
                        const groupId = group.id || group._id;
                        if (e.target.checked) {
                          setFormData({ ...formData, groupIds: [...formData.groupIds, groupId] })
                        } else {
                          setFormData({ 
                            ...formData, 
                            groupIds: formData.groupIds.filter(id => id !== groupId) 
                          })
                        }
                      }}
                    />
                    <span>
                      <strong>{group.name}</strong>
                      <br />
                      <small style={{ color: 'var(--text-light)' }}>
                        {group.contactCount || 0} contacts
                      </small>
                    </span>
                  </label>
                ))
              )}
            </div>
          </div>

          <div className="preview-section">
            <h3>📋 Preview</h3>
            <div className="preview-box">
              <p><strong>Recipients:</strong> {recipientCount} contacts</p>
              <p><strong>Groups:</strong> {formData.groupIds.length} selected</p>
              <p><strong>Message:</strong></p>
              <div className="message-preview">
                {formData.content || 'Your message will appear here...'}
              </div>
            </div>
          </div>

          <div className="fixed-bottom-button">
            <button 
              type="submit" 
              className="btn-primary btn-large" 
              disabled={sending || recipientCount === 0}
              style={{ 
                opacity: (sending || recipientCount === 0) ? 0.6 : 1,
                cursor: (sending || recipientCount === 0) ? 'not-allowed' : 'pointer'
              }}
            >
              {sending ? '📤 Sending...' : `📱 Send SMS to ${recipientCount} Contacts`}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
