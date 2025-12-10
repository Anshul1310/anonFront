// src/ResultsPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Result.module.css';
import Show from './Show';

const API_URL = 'https://annonymous-zeta.vercel.app/api';

const ResultsPage = () => {
    const navigate = useNavigate();
    const [candidates, setCandidates] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${API_URL}/candidates`);
                const data = await response.json();
                setCandidates(data);
                setIsLoading(false);
            } catch (error) {
                console.error("Error fetching results:", error);
                setIsLoading(false);
            }
        };

        fetchData();
        
        // Optional: Poll for updates every 5 seconds
        const interval = setInterval(fetchData, 5000);
        return () => clearInterval(interval);
    }, []);

    const totalVotes = candidates.reduce((acc, curr) => acc + (curr.votes || 0), 0);

    return (
        <div className={styles.pageWrapper}>
            <div className={`${styles.emojiBg} ${styles.e1}`}>🏆</div>
            <div className={`${styles.emojiBg} ${styles.e2}`}>✨</div>

            <div className={styles.container}>
                <button className={styles.backButton} onClick={() => navigate('/')}>
                    ← Back to Voting
                </button>

                <h1 className={styles.title}>Live Results</h1>
                <p className={styles.subtitle}>Total Votes Cast: {totalVotes}</p>

                {isLoading ? (
                    <p>Loading results...</p>
                ) : (
                    <div className={styles.grid}>
                        {candidates.map(candidate => (
                            <Show 
                                key={candidate._id}
                                name={candidate.name}
                                roll={candidate.roll}
                                votes={candidate.votes}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResultsPage;