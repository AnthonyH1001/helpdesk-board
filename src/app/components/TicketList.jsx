const TicketList = ({ tickets, onAddTOQueue, queue }) => {
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
            {tickets.map(ticket => (
                <TicketCard
                key={ticket.id}
                ticket={ticket}
                onAddToQueue={onAddTOQueue}
                isInQueue={queue[ticket.id] || false}
                />
            ))}
        </div>
    )
}