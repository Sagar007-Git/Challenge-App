export default function ChallengeCard({ challenge }) {
    // Function to get random background color class
    const getRandomColorClass = () => {
        const colors = [
            'bg-primary', 'bg-success', 'bg-info', 
            'bg-warning', 'bg-danger', 'bg-secondary'
        ];
        const randomIndex = Math.floor(Math.random() * colors.length);
        return colors[randomIndex];
    };

    // Format date if needed
    const formatMonth = (monthText) => {
        return monthText.charAt(0).toUpperCase() + monthText.slice(1);
    };

    return (
        <div className="card shadow-sm border-0 h-100 hover-lift">
            <div className="card-header border-0 pt-3 pb-2">
                <div className="d-flex justify-content-between align-items-start">
                    <span className={`badge ${getRandomColorClass()} rounded-pill px-3 py-2 fs-6`}>
                        <i className="bi bi-calendar3 me-1"></i>
                        {formatMonth(challenge.month)}
                    </span>
                    <small className="text-muted">ID: {challenge.id}</small>
                </div>
            </div>
            
            <div className="card-body pt-2 pb-3">
                <p className="card-text" style={{ minHeight: '100px' }}>
                    {challenge.description}
                </p>
            </div>
            
            <div className="card-footer bg-transparent border-0 pt-0 pb-3">
                <div className="d-flex justify-content-between">
                    <small className="text-muted">
                        <i className="bi bi-clock me-1"></i>
                        Added recently
                    </small>
                    <div className="btn-group" role="group">
                        <button className="btn btn-sm btn-outline-primary">
                            <i className="bi bi-pencil-square"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-danger">
                            <i className="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}