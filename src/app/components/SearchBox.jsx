const SerachBox = ({ value, onChange }) => {
    return (
        <div className="flex flex-col flex-1">
            <label className="text-sm font-medium mb-1">Search</label>
            <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search by title or description..."
            className="border border-gray-300 rounded px-3 py-2"
            />
        </div>
    )
}