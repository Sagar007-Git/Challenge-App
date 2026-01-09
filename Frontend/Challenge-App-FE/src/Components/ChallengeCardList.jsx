import ChallengeCard from "./ChallengeCard.jsx";

export default function ChallengeCardList({ challenges }) {
    return (
        <div className="mt-4">
            <div className="row justify-content-center mb-4">
                <div className="col-lg-10">
                    <div className="d-flex justify-content-between align-items-center">
                        <h2 className="h2">
                            <i className="bi bi-list-task me-2"></i>
                            Your Challenges
                        </h2>
                        <div className="d-flex align-items-center">
                            <span className="badge bg-secondary rounded-pill fs-6 px-3 py-2">
                                <i className="bi bi-trophy me-1"></i>
                                {challenges.length} Challenge{challenges.length !== 1 ? 's' : ''}
                            </span>
                        </div>
                    </div>
                    <hr className="my-3" />
                </div>
            </div>

            {challenges.length === 0 ? (
                <div className="row justify-content-center">
                    <div className="col-lg-8 col-md-10 text-center py-5">
                        <div className="display-1 text-muted mb-4">
                            <i className="bi bi-calendar-check"></i>
                        </div>
                        <h3 className="h3 text-muted mb-3">No Challenges Yet</h3>
                        <p className="lead text-muted mb-4">
                            Start by adding your first monthly challenge above!
                        </p>
                        <div className="text-muted">
                            <i className="bi bi-arrow-up-circle fs-1"></i>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                            {challenges.map((challenge) => (
                                <div key={challenge.id} className="col">
                                    <ChallengeCard challenge={challenge} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}