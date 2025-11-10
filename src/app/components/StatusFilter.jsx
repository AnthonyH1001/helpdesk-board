const StatusFilter = ({ value, onChange }) => {
    return (
        <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Status</label>
            <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2"
            >
                <option value="All">All</option>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="On Hold">On Hold</option>
        <option value="Resolved">Resolved</option>
            </select>
        </div>
    )
}