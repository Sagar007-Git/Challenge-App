import { useEffect, useState } from 'react'
import './App.css'
import ChallengeForm from './Components/ChallengeForm.jsx'
import ChallengeCardList from './Components/ChallengeCardList.jsx'
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [challenges, setChallenges] = useState([])
  
  const fetchChallenges = async () => {
    try {
      const response = await axios.get('http://localhost:8080/challenges');
      setChallenges(response.data);
    } catch (error) {
      console.error("Error fetching challenges:", error);
    }
  }

  useEffect(() => {
    fetchChallenges();
  }, [])

  const onChallengeAdded = () => {
    fetchChallenges();
  }

  return (
    <div className="container mt-4">
      {/* Header */}
      <div className="row justify-content-center mb-5">
        <div className="col-12 text-center">
          <h1 className="display-4 fw-bold text-primary">Monthly Challenges</h1>
          <p className="lead text-muted">Track and manage your monthly goals and achievements</p>
          <hr className="my-4" />
        </div>
      </div>

      {/* First Row: Challenge Form */}
      <div className="row justify-content-center mb-5">
        <div className="col-lg-8 col-md-10">
          <div className="card shadow border-0">
            <div className="card-header bg-primary text-white py-3">
              <h2 className="card-title h4 mb-0">Add New Challenge</h2>
            </div>
            <div className="card-body p-4">
              <ChallengeForm onChallengeAdded={onChallengeAdded} />
            </div>
          </div>
        </div>
      </div>

      {/* Second Row: Challenge Cards */}
      <div className="row justify-content-center">
        <div className="col-12">
          <ChallengeCardList challenges={challenges} />
        </div>
      </div>
    </div>
  )
}

export default App