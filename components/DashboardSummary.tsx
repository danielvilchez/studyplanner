export default function DashboardSummary({ pending, completed, upcoming }: { pending: number, completed: number, upcoming: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      
      <div className="bg-white dark:bg-secondary-darkened/70 rounded-xl shadow-sm border border-gray-200 p-6 border-l-4 border-l-secondary dark:border-l-gray-50">
        <h3 className="text-gray-600 dark:text-gray-50 font-semibold text-sm uppercase tracking-wide">Pending Tasks</h3>
        <p className="text-4xl font-bold text-secondary-darkened dark:text-white mt-2">{pending}</p>
      </div>
      
      <div className="bg-white dark:bg-success-darkened rounded-xl shadow-sm border border-gray-200 p-6 border-l-4 border-l-success dark:border-l-gray-50">
        <h3 className="text-gray-600 dark:text-gray-50 font-semibold text-sm uppercase tracking-wide">Completed Tasks</h3>
        <p className="text-4xl font-bold text-success-darkened dark:text-white mt-2">{completed}</p>
      </div>
      
      <div className="bg-white dark:bg-danger-darkened/70 rounded-xl shadow-sm border border-gray-200 p-6 border-l-4 border-l-danger dark:border-l-gray-50">
        <h3 className="text-gray-600 dark:text-gray-50 font-semibold text-sm uppercase tracking-wide">Upcoming Deadlines</h3>
        <p className="text-4xl font-bold text-danger-darkened dark:text-white mt-2">{upcoming}</p>
      </div>
    </div>
  );
}