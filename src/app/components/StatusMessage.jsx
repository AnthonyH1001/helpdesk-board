const StatusMessage = ({ loading, error, isEmpty }) => {
    if (loading) return <div className='text-center py-8 text-gray-600'>Loading tickets...</div>;
    if (error) return <div className='text-center py-8 text-gray-600'>Unable to load tickets. Please try again.</div>
    if (isEmpty) return <div className='text-center py-8 text-gray-600'>No tickets match your filters</div>
    return null;
}