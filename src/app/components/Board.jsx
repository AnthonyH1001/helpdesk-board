const { use } = require("react");

const Board = () => {
    const [tickets, setTickets] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);
    const [queue, setQueue] = React.useState({});
    const [filters, setFilters] = React.useState({ status: 'all', priority: 'all' });
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchTickets = async () => {
            try {   
                setLoading(true);
                setError(false);

                await new Promise(resolve => setTimeout(resolve, 1000));
                setTickets(INITIAL_TICKETS)
            } catch (err) {
                setError(true);
            } finally {
                setLoading(false);
            }   
    };
        fetchTickets();
    }, []);

    useEffect(() => {
        if (tickets.length === 0) return;

        const interval = setInterval(() => {
            setTickets(prevTickets => {
                const index = Math.floor(Math.random() * prevTickets.length);
                const ticket = prevTickets[index];

                const statuses = ['Open', 'In Progress', 'On Hold', 'Resolved']
                const priorities = ['Low', 'Medium', 'High', 'Critical']

                const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
                const newPriority = priorities[Math.floor(Math.random() * priorities.length)];

                const updated = [...prevTickets];
                updated[index] = { ...ticket, status: newStatus, priority: newPriority, updatedAt: new Date().toISOString() };
                return updated;
            });
        }, math.random() * 4000 + 6000);

        return () => clearInterval(interval);
    }, [tickets.length]);

    const visibleTickets = tickets.filter(ticket => {
        const matchesStatus = filters.status === 'all' || ticket.status === filters.status;
        const matchesPriority = filters.priority === 'all' || ticket.priority === filters.priority;
        const searchLower = search.toLowerCase();
        const matchesSearch = !search || ticket.title.toLowerCase().includes(searchLower) || ticket.description.toLowerCase().includes(searchLower);
        return matchesStatus && matchesPriority && matchesSearch;
    });
    const handleAddToQueue = (ticketId) => {
    setQueue(prev => ({ ...prev, [ticketId]: true }));
  };

  const handleRemoveFromQueue = (ticketId) => {
    setQueue(prev => {
      const updated = { ...prev };
      delete updated[ticketId];
      return updated;
    });
  };

  const handleClearQueue = () => {
    setQueue({});
  };

  const isEmpty = !loading && !error && visibleTickets.length === 0;

  return (
    <div className="space-y-6">
      <div className="flex gap-4 flex-wrap items-end">
        <StatusFilter
          value={filters.status}
          onChange={(value) => setFilters(prev => ({ ...prev, status: value }))}
        />
        <PriorityFilter
          value={filters.priority}
          onChange={(value) => setFilters(prev => ({ ...prev, priority: value }))}
        />
        <SearchBox value={search} onChange={setSearch} />
      </div>

      <MyQueueSummary
        queue={queue}
        tickets={tickets}
        onRemove={handleRemoveFromQueue}
        onClear={handleClearQueue}
      />

      <StatusMessage loading={loading} error={error} isEmpty={isEmpty} />

      {!loading && !error && !isEmpty && (
        <TicketList
          tickets={visibleTickets}
          onAddToQueue={handleAddToQueue}
          queue={queue}
        />
      )}
    </div>
  );
};