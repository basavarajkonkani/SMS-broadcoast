import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import api from '../services/api'

export default function Logs() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedMessage, setSelectedMessage] = useState(null)

  useEffect(() => {
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    try {
      const res = await api.get('/messages')
      setMessages(res.data)
    } catch (error) {
      toast.error('Failed to load logs')
    } finally {
      setLoading(false)
    }
  }

  const viewDetails = async (id) => {
    try {
      const res = await api.get(`/messages/${id}`)
      setSelectedMessage(res.data)
    } catch (error) {
      toast.error('Failed to load message details')
    }
  }

  const getStatusBadge = (status) => {
    const colors = {
      delivered: 'success',
      partial: 'warning',
      failed: 'danger',
      pending: 'info',
      processing: 'info'
    }
    return <span className={`badge badge-${colors[status]}`}>{status}</span>
  }

  if (loading) return <div className="loading">Loading...</div>

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>📄 SMS Logs</h1>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Message</th>
              <th>Recipients</th>
              <th>Delivered</th>
              <th>Failed</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {messages.map(msg => (
              <tr key={msg._id}>
                <td data-label="Date">{new Date(msg.createdAt).toLocaleString()}</td>
                <td data-label="Message" className="truncate">{msg.content}</td>
                <td data-label="Recipients">{msg.recipientCount}</td>
                <td data-label="Delivered">{msg.deliveredCount}</td>
                <td data-label="Failed">{msg.failedCount}</td>
                <td data-label="Status">{getStatusBadge(msg.status)}</td>
                <td data-label="Actions">
                  <button className="btn-sm btn-secondary" onClick={() => viewDetails(msg._id)}>
                    👁️ View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-light)' }}>
            <p>No SMS logs found. Send your first message!</p>
          </div>
        )}
      </div>

      {selectedMessage && (
        <div className="modal-overlay" onClick={() => setSelectedMessage(null)}>
          <div className="modal-content modal-large" onClick={e => e.stopPropagation()}>
            <h2>📋 Message Details</h2>
            <div className="message-details">
              <p><strong>Content:</strong> {selectedMessage.content}</p>
              <p><strong>Status:</strong> {getStatusBadge(selectedMessage.status)}</p>
              <p><strong>Sent:</strong> {new Date(selectedMessage.createdAt).toLocaleString()}</p>
              <p><strong>Groups:</strong> {selectedMessage.group_ids?.map(g => g.name).join(', ') || 'All'}</p>
              
              <h3>📊 Delivery Logs</h3>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Phone</th>
                      <th>Status</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedMessage.logs?.map((log, idx) => (
                      <tr key={idx}>
                        <td data-label="Phone">{log.phoneNumber}</td>
                        <td data-label="Status">{getStatusBadge(log.status)}</td>
                        <td data-label="Time">{new Date(log.createdAt).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setSelectedMessage(null)}>
                ✖️ Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
