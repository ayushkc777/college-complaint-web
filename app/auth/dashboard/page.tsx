export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8 bg-white p-4 rounded-lg shadow-sm">
          <h1 className="text-xl font-bold text-blue-800">College Complaint Portal</h1>
          <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">Student View</span>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-orange-400">
            <h3 className="text-gray-500 text-sm font-semibold uppercase">Pending Issues</h3>
            <p className="text-3xl font-bold">2</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-400">
            <h3 className="text-gray-500 text-sm font-semibold uppercase">Resolved</h3>
            <p className="text-3xl font-bold">5</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-sm text-center border border-gray-100">
          <p className="text-gray-400 italic">No recent activity to display. All systems normal.</p>
        </div>
      </div>
    </div>
  );
}