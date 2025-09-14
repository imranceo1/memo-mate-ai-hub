'use client'

import { useState } from 'react'
import { FaPlus, FaUserPlus, FaShare, FaUsers, FaComment, FaCheck, FaClock } from 'react-icons/fa6'

interface SharedTask {
  id: string
  title: string
  description: string
  owner: string
  collaborators: string[]
  status: 'pending' | 'in-progress' | 'completed'
  dueDate: string
  comments: Comment[]
}

interface Comment {
  id: string
  author: string
  text: string
  timestamp: string
}

export default function TaskSharePage() {
  const [sharedTasks, setSharedTasks] = useState<SharedTask[]>([
    {
      id: '1',
      title: 'Website Redesign Project',
      description: 'Complete redesign of the company website with modern UI/UX',
      owner: 'Sarah Johnson',
      collaborators: ['Mike Chen', 'Emily Davis', 'Alex Rodriguez'],
      status: 'in-progress',
      dueDate: '2024-01-15',
      comments: [
        {
          id: '1',
          author: 'Mike Chen',
          text: 'I\'ve completed the wireframes for the homepage. Ready for review.',
          timestamp: '2024-01-10T10:30:00Z'
        },
        {
          id: '2',
          author: 'Emily Davis',
          text: 'Great work Mike! I\'ll start working on the color scheme next.',
          timestamp: '2024-01-10T11:15:00Z'
        }
      ]
    },
    {
      id: '2',
      title: 'Q4 Marketing Campaign',
      description: 'Develop and execute marketing strategy for Q4 product launch',
      owner: 'Alex Rodriguez',
      collaborators: ['Sarah Johnson', 'David Kim'],
      status: 'pending',
      dueDate: '2024-01-20',
      comments: []
    },
    {
      id: '3',
      title: 'Database Migration',
      description: 'Migrate legacy database to new cloud infrastructure',
      owner: 'David Kim',
      collaborators: ['Mike Chen'],
      status: 'completed',
      dueDate: '2024-01-05',
      comments: [
        {
          id: '3',
          author: 'David Kim',
          text: 'Migration completed successfully. All data verified.',
          timestamp: '2024-01-05T16:45:00Z'
        }
      ]
    }
  ])

  const [showCreateForm, setShowCreateForm] = useState(false)
  const [showInviteForm, setShowInviteForm] = useState(false)
  const [selectedTask, setSelectedTask] = useState<string | null>(null)
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    dueDate: '',
    collaborators: ''
  })
  const [newComment, setNewComment] = useState('')

  const createSharedTask = () => {
    if (newTask.title.trim()) {
      const collaborators = newTask.collaborators
        .split(',')
        .map(email => email.trim())
        .filter(email => email)

      const task: SharedTask = {
        id: Date.now().toString(),
        title: newTask.title,
        description: newTask.description,
        owner: 'You',
        collaborators,
        status: 'pending',
        dueDate: newTask.dueDate,
        comments: []
      }
      setSharedTasks([...sharedTasks, task])
      setNewTask({ title: '', description: '', dueDate: '', collaborators: '' })
      setShowCreateForm(false)
    }
  }

  const addComment = (taskId: string) => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        author: 'You',
        text: newComment,
        timestamp: new Date().toISOString()
      }
      
      setSharedTasks(tasks => 
        tasks.map(task => 
          task.id === taskId 
            ? { ...task, comments: [...task.comments, comment] }
            : task
        )
      )
      setNewComment('')
    }
  }

  const updateTaskStatus = (taskId: string, status: SharedTask['status']) => {
    setSharedTasks(tasks =>
      tasks.map(task => task.id === taskId ? { ...task, status } : task)
    )
  }

  const getStatusColor = (status: SharedTask['status']) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100'
      case 'in-progress': return 'text-blue-600 bg-blue-100'
      case 'pending': return 'text-gray-600 bg-gray-100'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Task Share</h1>
          <p className="text-gray-600">Collaborate on tasks with your team</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setShowInviteForm(true)}
            className="btn-secondary flex items-center space-x-2"
          >
            <FaUserPlus className="w-4 h-4" />
            <span>Invite Team</span>
          </button>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <FaPlus className="w-4 h-4" />
            <span>Share Task</span>
          </button>
        </div>
      </div>

      {showCreateForm && (
        <div className="card mb-8">
          <h3 className="text-lg font-semibold mb-4">Create Shared Task</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Task Title
              </label>
              <input
                type="text"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                className="input-field"
                placeholder="Enter task title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={newTask.dueDate}
                onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                className="input-field"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                className="input-field"
                rows={3}
                placeholder="Enter task description"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Collaborators (comma-separated emails)
              </label>
              <input
                type="text"
                value={newTask.collaborators}
                onChange={(e) => setNewTask({ ...newTask, collaborators: e.target.value })}
                className="input-field"
                placeholder="john@example.com, jane@example.com"
              />
            </div>
          </div>
          <div className="flex space-x-3 mt-4">
            <button onClick={createSharedTask} className="btn-primary">
              Create & Share
            </button>
            <button onClick={() => setShowCreateForm(false)} className="btn-secondary">
              Cancel
            </button>
          </div>
        </div>
      )}

      {showInviteForm && (
        <div className="card mb-8">
          <h3 className="text-lg font-semibold mb-4">Invite Team Members</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Addresses
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="Enter email addresses separated by commas"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Message (optional)
              </label>
              <textarea
                className="input-field"
                rows={3}
                placeholder="Add a personal message to your invitation"
              />
            </div>
          </div>
          <div className="flex space-x-3 mt-4">
            <button className="btn-primary">Send Invitations</button>
            <button onClick={() => setShowInviteForm(false)} className="btn-secondary">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {sharedTasks.map((task) => (
          <div key={task.id} className="card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {task.title}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(task.status)}`}>
                    {task.status.replace('-', ' ')}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">{task.description}</p>
                
                <div className="flex items-center space-x-6 text-sm text-gray-500 mb-3">
                  <div className="flex items-center space-x-1">
                    <FaUsers className="w-4 h-4" />
                    <span>Owner: {task.owner}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <FaClock className="w-4 h-4" />
                    <span>Due: {formatDate(task.dueDate)}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-sm font-medium text-gray-700">Collaborators:</span>
                  <div className="flex flex-wrap gap-2">
                    {task.collaborators.map((collaborator, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {collaborator}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex space-x-2">
                {task.status !== 'completed' && (
                  <button
                    onClick={() => updateTaskStatus(task.id, 'completed')}
                    className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                    title="Mark as completed"
                  >
                    <FaCheck className="w-4 h-4" />
                  </button>
                )}
                {task.status === 'pending' && (
                  <button
                    onClick={() => updateTaskStatus(task.id, 'in-progress')}
                    className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                    title="Start task"
                  >
                    <FaClock className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={() => setSelectedTask(selectedTask === task.id ? null : task.id)}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  title="View comments"
                >
                  <FaComment className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Comments section */}
            {selectedTask === task.id && (
              <div className="border-t pt-4 mt-4">
                <h4 className="font-medium text-gray-900 mb-3">Comments ({task.comments.length})</h4>
                
                <div className="space-y-3 mb-4">
                  {task.comments.map((comment) => (
                    <div key={comment.id} className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-gray-900">{comment.author}</span>
                        <span className="text-xs text-gray-500">{formatTimestamp(comment.timestamp)}</span>
                      </div>
                      <p className="text-gray-700">{comment.text}</p>
                    </div>
                  ))}
                </div>

                <div className="flex space-x-3">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="flex-1 input-field"
                    placeholder="Add a comment..."
                    onKeyPress={(e) => e.key === 'Enter' && addComment(task.id)}
                  />
                  <button
                    onClick={() => addComment(task.id)}
                    className="btn-primary"
                  >
                    Comment
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {sharedTasks.length === 0 && (
        <div className="text-center py-12">
          <FaShare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No shared tasks yet</h3>
          <p className="text-gray-600 mb-4">Create your first shared task to start collaborating</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn-primary"
          >
            Create Shared Task
          </button>
        </div>
      )}
    </div>
  )
}