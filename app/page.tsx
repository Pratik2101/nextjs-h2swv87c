export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <nav className="flex justify-between items-center mb-12">
        <h1 className="text-2xl font-bold text-blue-600">Nexus AI</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          New Project
        </button>
      </nav>
      
      <main className="max-w-4xl mx-auto">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold mb-2">Welcome to your Agentic Workflow</h2>
          <p className="text-gray-600">Start by typing a goal to generate a project plan.</p>
        </div>
      </main>
    </div>
  );
}