'use client'

import { useState } from 'react'
import { format, addDays, subDays } from 'date-fns'
import { FaPlus, FaCheck, FaClock, FaCalendarAlt } from 'react-icons/fa6'

interface Task {
  id: string
  title: string
  description: string
  dueDate: Date
  status: 'pending' | 'in-progress' | 'completed'
  priority: 'low' | 'medium' | 'high'
}

export default function TimelinePage() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Design new homepage',
      description: 'Create wireframes and mockups for the new homepage design',
      dueDate: new Date(),
      status: 'in-progress',
      priority: 'high'
    },
    {
      id: '2',
      title: 'Review team proposals',
      description: 'Review and provide feedback on Q4 project proposals',
      dueDate: addDays(new Date(), 1),
      status: 'pending',
      priority: 'medium'
    },
    {
      id: '3',
      title: 'Update documentation',
      description: 'Update API documentation with latest changes',
      dueDate: addDays(new Date(), 2),
      status: 'pending',
      priority: 'low'
    },
    {
      id: '4',
      title: 'Client meeting',
      description: 'Weekly check-in with client about project progress',
      dueDate: subDays(new Date(), 1),
      status: 'completed',
      priority: 'high'
    }
  ])

  const [showAddForm, setShowAddForm] = useState(false)
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    dueDate: format(new Date(), 'yyyy-MM-dd'),
    priority: 'medium' as 'low' | 'medium' | 'high'
  })

  const addTask = () => {
    if (newTask.title.trim()) {
      const task: Task = {
        id: Date.now().toString(),
        title: newTask.title,
        description: newTask.description,
        dueDate: new Date(newTask.dueDate),
        status: 'pending',
        priority: newTask.priority
      }
      setTasks([...tasks, task])
      setNewTask({ title: '', description: '', dueDate: format(new Date(), 'yyyy-MM-dd'), priority: 'medium' })
      setShowAddForm(false)
    }
  }

  const updateTaskStatus = (id: string, status: Task['status']) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, status } : task))
  }

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'low': return 'text-green-600 bg-green-100'
    }
  }

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100'
      case 'in-progress': return 'text-blue-600 bg-blue-100'
      case 'pending': return 'text-gray-600 bg-gray-100'
    }
  }

  const sortedTasks = [...tasks].sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Timeline</h1>
          <p className="text-gray-600">Track your tasks chronologically</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <FaPlus className="w-4 h-4" />
          <span>Add Task</span>
        </button>
      </div>

      {showAddForm && (
        <div className="card mb-8">
          <h3 className="text-lg font-semibold mb-4">Add New Task</h3>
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
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Priority
              </label>
              <select
                value={newTask.priority}
                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as Task['priority'] })}
                className="input-field"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <div className="flex space-x-3 mt-4">
            <button onClick={addTask} className="btn-primary">
              Add Task
            </button>
            <button onClick={() => setShowAddForm(false)} className="btn-secondary">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {sortedTasks.map((task, index) => (
          <div key={task.id} className="relative">
            {/* Timeline line */}
            {index < sortedTasks.length - 1 && (
              <div className="absolute left-6 top-16 w-0.5 h-20 bg-gray-300"></div>
            )}
            
            <div className="flex items-start space-x-4">
              {/* Timeline dot */}
              <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                task.status === 'completed' ? 'bg-green-500' : 
                task.status === 'in-progress' ? 'bg-blue-500' : 'bg-gray-400'
              }`}>
                {task.status === 'completed' ? (
                  <FaCheck className="w-6 h-6 text-white" />
                ) : (
                  <FaClock className="w-6 h-6 text-white" />
                )}
              </div>

              {/* Task content */}
              <div className="flex-1 card">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {task.title}
                    </h3>
                    <p className="text-gray-600 mb-2">{task.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <FaCalendarAlt className="w-4 h-4" />
                        <span>{format(task.dueDate, 'MMM dd, yyyy')}</span>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                        {task.priority} priority
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(task.status)}`}>
                      {task.status.replace('-', ' ')}
                    </span>
                    <div className="flex space-x-1">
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
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {tasks.length === 0 && (
        <div className="text-center py-12">
          <FaCalendarAlt className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks yet</h3>
          <p className="text-gray-600 mb-4">Create your first task to get started</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="btn-primary"
          >
            Add Your First Task
          </button>
        </div>
      )}
    </div>
  )
}