import { useState } from 'react';
import axios from 'axios';

export default function ChallengeForm({ onChallengeAdded }) {
    const [month, setMonth] = useState('');
    const [description, setDescription] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            await axios.post('http://localhost:8080/challenges', { month, description });
            setDescription('');
            setMonth('');
            onChallengeAdded();
        } catch (error) {
            console.error("Error submitting challenge:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="needs-validation" noValidate>
            <div className="row g-3">
                <div className="col-md-6">
                    <label htmlFor="month" className="form-label fw-semibold">
                        <i className="bi bi-calendar-month me-2"></i>
                        Month *
                    </label>
                    <input 
                        type="text" 
                        id="month" 
                        className="form-control form-control-lg"
                        placeholder="e.g., January 2024"
                        value={month} 
                        onChange={(e) => setMonth(e.target.value)} 
                        required
                    />
                    <div className="form-text">Enter the month and year for your challenge</div>
                </div>
                
                <div className="col-md-12">
                    <label htmlFor="description" className="form-label fw-semibold">
                        <i className="bi bi-card-text me-2"></i>
                        Challenge Description *
                    </label>
                    <textarea 
                        id="description" 
                        className="form-control"
                        rows="4"
                        placeholder="Describe what you want to achieve this month..."
                        value={description} 
                        onChange={(e) => setDescription(e.target.value)} 
                        required
                    ></textarea>
                    <div className="form-text">Be specific about your goals and objectives</div>
                </div>
                
                <div className="col-12 mt-4">
                    <div className="d-grid">
                        <button 
                            type="submit" 
                            className="btn btn-primary btn-lg"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    Adding Challenge...
                                </>
                            ) : (
                                <>
                                    <i className="bi bi-plus-circle me-2"></i>
                                    Add New Challenge
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </form>
    );
}