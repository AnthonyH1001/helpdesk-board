const PriorityFilter = ({ value, onChange }) => {
    return (
        <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Priority</label>
            <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2"
            >
                <option value="All">All</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
        <option value="Critical">Critical</option>
            </select>
        </div>
    )
}