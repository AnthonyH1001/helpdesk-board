const TicketCard = ({ ticket, onAddToQueue, isInQueue }) => {
    const priorityColors = {
    Low: 'bg-blue-100 text-blue-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    High: 'bg-orange-100 text-orange-800',
    Critical: 'bg-red-100 text-red-800'
    };

    const statusColor = {
    Open: 'bg-green-100 text-green-800',
    'In Progress': 'bg-purple-100 text-purple-800',
    'On Hold': 'bg-gray-100 text-gray-800',
    Resolved: 'bg-blue-100 text-blue-800'
    };

    return (
        <div className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-lg">{ticket.title}</h3>
        <span className="text-xs text-gray-500">{ticket.id}</span>
      </div>
      <p className="text-sm text-gray-600 mb-3">{ticket.description}</p>
      <div className="flex gap-2 mb-3 flex-wrap">
        <span className={`px-2 py-1 rounded text-xs font-medium ${priorityColors[ticket.priority]}`}>
          {ticket.priority}
        </span>
        <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[ticket.status]}`}>
          {ticket.status}
        </span>
      </div>
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-600">
          <div>Assignee: {ticket.assignee}</div>
          <div className="text-xs">Updated: {new Date(ticket.updatedAt).toLocaleString()}</div>
        </div>
        <button
          onClick={() => onAddToQueue(ticket.id)}
          disabled={isInQueue}
          className={`px-3 py-1 rounded text-sm ${
            isInQueue
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {isInQueue ? 'In Queue' : 'Add to Queue'}
        </button>
      </div>
      {isInQueue && <p className="text-xs text-blue-600 mt-2">✓ Already in your queue</p>}
    </div>
    );
};