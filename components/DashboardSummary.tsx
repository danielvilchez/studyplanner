export default function DashboardSummary({ pending, completed, upcoming }: { pending: number, completed: number, upcoming: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 border-l-4 border-l-[#3083DC]">
        <h3 className="text-gray-600 font-medium text-sm uppercase tracking-wide">Pending Tasks</h3>
        <p className="text-4xl font-bold text-secondary mt-2">{pending}</p>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 border-l-4 border-l-success">
        <h3 className="text-gray-600 font-medium text-sm uppercase tracking-wide">Completed Tasks</h3>
        <p className="text-4xl font-bold text-success mt-2">{completed}</p>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 border-l-4 border-l-danger">
        <h3 className="text-gray-600 font-medium text-sm uppercase tracking-wide">Upcoming Deadlines</h3>
        <p className="text-4xl font-bold text-danger mt-2">{upcoming}</p>
      </div>
    </div>
  );
}