'use client'

import { useState, useEffect } from 'react'
import { FaPlus, FaBell, FaClock, FaCalendarAlt, FaTrash, FaEdit, FaCheck } from 'react-icons/fa6'

interface Reminder {
  id: string
  title: string
  description: string
  dueDate: string
  dueTime: string
  priority: 'low' | 'medium' | 'high'
  isCompleted: boolean
  isRecurring: boolean
  recurringType?: 'daily' | 'weekly' | 'monthly'
  createdAt: string
}

export default function ReminderPage() {
  const [reminders, setReminders] = useState<Reminder[]>([
    {
      id: '1',
      title: 'Team Standup Meeting',
      description: 'Daily standup with the development team',
      dueDate: '2024-01-12',
      dueTime: '09:00',
      priority: 'high',
      isCompleted: false,
      isRecurring: true,
      recurringType: 'daily',
      createdAt: '2024-01-10T08:00:00Z'
    },
    {
      id: '2',
      title: 'Client Presentation',
      description: 'Present Q4 results to the client',
      dueDate: '2024-01-15',
      dueTime: '14:30',
      priority: 'high',
      isCompleted: false,
      isRecurring: false,
      createdAt: '2024-01-08T10:00:00Z'
    },
    {
      id: '3',
      title: 'Code Review',
      description: 'Review pull requests for the new feature',
      dueDate: '2024-01-12',
      dueTime: '16:00',
      priority: 'medium',
      isCompleted: true,
      isRecurring: false,
      createdAt: '2024-01-11T12:00:00Z'
    },
    {
      id: '4',
      title: 'Weekly Report',
      description: 'Prepare and submit weekly progress report',
      dueDate: '2024-01-14',
      dueTime: '17:00',
      priority: 'medium',
      isCompleted: false,
      isRecurring: true,
      recurringType: 'weekly',
      createdAt: '2024-01-07T09:00:00Z'
    }
  ])

  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingReminder, setEditingReminder] = useState<string | null>(null)
  const [newReminder, setNewReminder] = useState({
    title: '',
    description: '',
    dueDate: '',
    dueTime: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    isRecurring: false,
    recurringType: 'daily' as 'daily' | 'weekly' | 'monthly'
  })

  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const createReminder = () => {
    if (newReminder.title.trim()) {
      const reminder: Reminder = {
        id: Date.now().toString(),
        title: newReminder.title,
        description: newReminder.description,
        dueDate: newReminder.dueDate,
        dueTime: newReminder.dueTime,
        priority: newReminder.priority,
        isCompleted: false,
        isRecurring: newReminder.isRecurring,
        recurringType: newReminder.recurringType,
        createdAt: new Date().toISOString()
      }
      setReminders([...reminders, reminder])
      setNewReminder({
        title: '',
        description: '',
        dueDate: '',
        dueTime: '',
        priority: 'medium',
        isRecurring: false,
        recurringType: 'daily'
      })
      setShowCreateForm(false)
    }
  }

  const updateReminder = (id: string) => {
    if (newReminder.title.trim()) {
      setReminders(reminders.map(reminder => 
        reminder.id === id 
          ? { 
              ...reminder, 
              title: newReminder.title,
              description: newReminder.description,
              dueDate: newReminder.dueDate,
              dueTime: newReminder.dueTime,
              priority: newReminder.priority,
              isRecurring: newReminder.isRecurring,
              recurringType: newReminder.recurringType
            }
          : reminder
      ))
      setEditingReminder(null)
      setNewReminder({
        title: '',
        description: '',
        dueDate: '',
        dueTime: '',
        priority: 'medium',
        isRecurring: false,
        recurringType: 'daily'
      })
    }
  }

  const deleteReminder = (id: string) => {
    setReminders(reminders.filter(reminder => reminder.id !== id))
  }

  const toggleCompleted = (id: string) => {
    setReminders(reminders.map(reminder => 
      reminder.id === id 
        ? { ...reminder, isCompleted: !reminder.isCompleted }
        : reminder
    ))
  }

  const startEdit = (reminder: Reminder) => {
    setNewReminder({
      title: reminder.title,
      description: reminder.description,
      dueDate: reminder.dueDate,
      dueTime: reminder.dueTime,
      priority: reminder.priority,
      isRecurring: reminder.isRecurring,
      recurringType: reminder.recurringType || 'daily'
    })
    setEditingReminder(reminder.id)
  }

  const getPriorityColor = (priority: Reminder['priority']) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'low': return 'text-green-600 bg-green-100'
    }
  }

  const isOverdue = (dueDate: string, dueTime: string) => {
    const dueDateTime = new Date(`${dueDate}T${dueTime}`)
    return dueDateTime < currentTime && !reminders.find(r => r.dueDate === dueDate && r.dueTime === dueTime)?.isCompleted
  }

  const isUpcoming = (dueDate: string, dueTime: string) => {
    const dueDateTime = new Date(`${dueDate}T${dueTime}`)
    const timeDiff = dueDateTime.getTime() - currentTime.getTime()
    return timeDiff > 0 && timeDiff <= 24 * 60 * 60 * 1000 // Within 24 hours
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatTime = (timeString: string) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    })
  }

  const sortedReminders = [...reminders].sort((a, b) => {
    const aDateTime = new Date(`${a.dueDate}T${a.dueTime}`)
    const bDateTime = new Date(`${b.dueDate}T${b.dueTime}`)
    return aDateTime.getTime() - bDateTime.getTime()
  })

  const upcomingReminders = sortedReminders.filter(r => !r.isCompleted && isUpcoming(r.dueDate, r.dueTime))
  const overdueReminders = sortedReminders.filter(r => !r.isCompleted && isOverdue(r.dueDate, r.dueTime))
  const otherReminders = sortedReminders.filter(r => !r.isCompleted && !isUpcoming(r.dueDate, r.dueTime) && !isOverdue(r.dueDate, r.dueTime))
  const completedReminders = sortedReminders.filter(r => r.isCompleted)

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reminders</h1>
          <p className="text-gray-600">Never miss important deadlines and meetings</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <FaPlus className="w-4 h-4" />
          <span>Add Reminder</span>
        </button>
      </div>

      {/* Current Time Display */}
      <div className="card mb-8 bg-gradient-to-r from-primary-50 to-blue-50 border-primary-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Current Time</h3>
            <p className="text-2xl font-mono text-primary-600">
              {currentTime.toLocaleString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
              })}
            </p>
          </div>
          <FaClock className="w-12 h-12 text-primary-500" />
        </div>
      </div>

      {/* Create/Edit Form */}
      {(showCreateForm || editingReminder) && (
        <div className="card mb-8">
          <h3 className="text-lg font-semibold mb-4">
            {editingReminder ? 'Edit Reminder' : 'Create New Reminder'}
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title
              </label>
              <input
                type="text"
                value={newReminder.title}
                onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
                className="input-field"
                placeholder="Enter reminder title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Priority
              </label>
              <select
                value={newReminder.priority}
                onChange={(e) => setNewReminder({ ...newReminder, priority: e.target.value as Reminder['priority'] })}
                className="input-field"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={newReminder.dueDate}
                onChange={(e) => setNewReminder({ ...newReminder, dueDate: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Time
              </label>
              <input
                type="time"
                value={newReminder.dueTime}
                onChange={(e) => setNewReminder({ ...newReminder, dueTime: e.target.value })}
                className="input-field"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={newReminder.description}
                onChange={(e) => setNewReminder({ ...newReminder, description: e.target.value })}
                className="input-field"
                rows={3}
                placeholder="Enter reminder description"
              />
            </div>
            <div className="md:col-span-2">
              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newReminder.isRecurring}
                    onChange={(e) => setNewReminder({ ...newReminder, isRecurring: e.target.checked })}
                    className="mr-2"
                  />
                  <span className="text-sm font-medium text-gray-700">Recurring</span>
                </label>
                {newReminder.isRecurring && (
                  <select
                    value={newReminder.recurringType}
                    onChange={(e) => setNewReminder({ ...newReminder, recurringType: e.target.value as Reminder['recurringType'] })}
                    className="input-field w-auto"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                )}
              </div>
            </div>
          </div>
          <div className="flex space-x-3 mt-4">
            <button 
              onClick={editingReminder ? () => updateReminder(editingReminder) : createReminder} 
              className="btn-primary"
            >
              {editingReminder ? 'Update Reminder' : 'Create Reminder'}
            </button>
            <button 
              onClick={() => {
                setShowCreateForm(false)
                setEditingReminder(null)
                setNewReminder({
                  title: '',
                  description: '',
                  dueDate: '',
                  dueTime: '',
                  priority: 'medium',
                  isRecurring: false,
                  recurringType: 'daily'
                })
              }} 
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Overdue Reminders */}
      {overdueReminders.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-red-600 mb-4 flex items-center">
            <FaBell className="w-5 h-5 mr-2" />
            Overdue ({overdueReminders.length})
          </h2>
          <div className="space-y-4">
            {overdueReminders.map((reminder) => (
              <div key={reminder.id} className="card border-red-200 bg-red-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {reminder.title}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(reminder.priority)}`}>
                        {reminder.priority}
                      </span>
                      {reminder.isRecurring && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {reminder.recurringType}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 mb-2">{reminder.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <FaCalendarAlt className="w-4 h-4" />
                        <span>{formatDate(reminder.dueDate)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FaClock className="w-4 h-4" />
                        <span>{formatTime(reminder.dueTime)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => toggleCompleted(reminder.id)}
                      className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                      title="Mark as completed"
                    >
                      <FaCheck className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => startEdit(reminder)}
                      className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                      title="Edit reminder"
                    >
                      <FaEdit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteReminder(reminder.id)}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                      title="Delete reminder"
                    >
                      <FaTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Reminders */}
      {upcomingReminders.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-orange-600 mb-4 flex items-center">
            <FaBell className="w-5 h-5 mr-2" />
            Upcoming Today ({upcomingReminders.length})
          </h2>
          <div className="space-y-4">
            {upcomingReminders.map((reminder) => (
              <div key={reminder.id} className="card border-orange-200 bg-orange-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {reminder.title}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(reminder.priority)}`}>
                        {reminder.priority}
                      </span>
                      {reminder.isRecurring && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {reminder.recurringType}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 mb-2">{reminder.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <FaCalendarAlt className="w-4 h-4" />
                        <span>{formatDate(reminder.dueDate)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FaClock className="w-4 h-4" />
                        <span>{formatTime(reminder.dueTime)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => toggleCompleted(reminder.id)}
                      className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                      title="Mark as completed"
                    >
                      <FaCheck className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => startEdit(reminder)}
                      className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                      title="Edit reminder"
                    >
                      <FaEdit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteReminder(reminder.id)}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                      title="Delete reminder"
                    >
                      <FaTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Other Reminders */}
      {otherReminders.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">All Reminders</h2>
          <div className="space-y-4">
            {otherReminders.map((reminder) => (
              <div key={reminder.id} className="card">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {reminder.title}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(reminder.priority)}`}>
                        {reminder.priority}
                      </span>
                      {reminder.isRecurring && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {reminder.recurringType}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 mb-2">{reminder.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <FaCalendarAlt className="w-4 h-4" />
                        <span>{formatDate(reminder.dueDate)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FaClock className="w-4 h-4" />
                        <span>{formatTime(reminder.dueTime)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => toggleCompleted(reminder.id)}
                      className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                      title="Mark as completed"
                    >
                      <FaCheck className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => startEdit(reminder)}
                      className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                      title="Edit reminder"
                    >
                      <FaEdit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteReminder(reminder.id)}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                      title="Delete reminder"
                    >
                      <FaTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completed Reminders */}
      {completedReminders.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-green-600 mb-4">Completed ({completedReminders.length})</h2>
          <div className="space-y-4">
            {completedReminders.map((reminder) => (
              <div key={reminder.id} className="card bg-green-50 border-green-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 line-through">
                        {reminder.title}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(reminder.priority)}`}>
                        {reminder.priority}
                      </span>
                      {reminder.isRecurring && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {reminder.recurringType}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 mb-2 line-through">{reminder.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <FaCalendarAlt className="w-4 h-4" />
                        <span>{formatDate(reminder.dueDate)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FaClock className="w-4 h-4" />
                        <span>{formatTime(reminder.dueTime)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => toggleCompleted(reminder.id)}
                      className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Mark as pending"
                    >
                      <FaCheck className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteReminder(reminder.id)}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                      title="Delete reminder"
                    >
                      <FaTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {reminders.length === 0 && (
        <div className="text-center py-12">
          <FaBell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No reminders yet</h3>
          <p className="text-gray-600 mb-4">Create your first reminder to stay on track</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn-primary"
          >
            Create Your First Reminder
          </button>
        </div>
      )}
    </div>
  )
}