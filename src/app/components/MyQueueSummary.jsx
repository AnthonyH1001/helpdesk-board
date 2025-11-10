const MyQueueSummary = ({ queue, tickets, onRemove, onClear }) => {
    const queuedTickets = tickets.filter(t => queue[t.id]);
    const count = queuedTickets.length;

    if (count === 0) {
        return (
            <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                <h2 className="font-semibold text-lg mb-2">My Queue (0)</h2>
                <p className="text-sm text-gray-600">No tickets in your queue yet.</p>
            </div>
        )
    }

    return (
        <div className="border border-gray-200 rounded-lg p-4 bg-blue-50">
            <div className="flex justify-between items-center mb-3">
            <h2 className="font-semibold text-lg">My Queue ({count})</h2>
            <button
            onClick={onClear}
            className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
            >
                Clear Queue
        </button>
      </div>
      <ul className="space-y-2">
        {queuedTickets.map(ticket => (
          <li key={ticket.id} className="flex justify-between items-center bg-white p-2 rounded">
            <span className="text-sm">{ticket.title}</span>
            <button
              onClick={() => onRemove(ticket.id)}
              className="text-red-600 hover:text-red-800 text-sm"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};