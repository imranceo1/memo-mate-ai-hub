import Link from 'next/link'
import { FaTimeline, FaShare, FaBell } from 'react-icons/fa6'

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Task Manager
        </h1>
        <p className="text-xl text-gray-600">
          Organize your tasks with timeline view, sharing, and reminders
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <Link href="/timeline" className="group">
          <div className="card hover:shadow-lg transition-shadow duration-200 group-hover:border-primary-300">
            <div className="flex items-center justify-center w-16 h-16 bg-primary-100 rounded-lg mb-4 mx-auto">
              <FaTimeline className="text-2xl text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
              Timeline
            </h3>
            <p className="text-gray-600 text-center">
              View your tasks in a chronological timeline with visual progress tracking
            </p>
          </div>
        </Link>

        <Link href="/task-share" className="group">
          <div className="card hover:shadow-lg transition-shadow duration-200 group-hover:border-primary-300">
            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-lg mb-4 mx-auto">
              <FaShare className="text-2xl text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
              Task Share
            </h3>
            <p className="text-gray-600 text-center">
              Share tasks with team members and collaborate on projects
            </p>
          </div>
        </Link>

        <Link href="/reminder" className="group">
          <div className="card hover:shadow-lg transition-shadow duration-200 group-hover:border-primary-300">
            <div className="flex items-center justify-center w-16 h-16 bg-orange-100 rounded-lg mb-4 mx-auto">
              <FaBell className="text-2xl text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
              Reminders
            </h3>
            <p className="text-gray-600 text-center">
              Set up notifications and reminders for important deadlines
            </p>
          </div>
        </Link>
      </div>
    </div>
  )
}