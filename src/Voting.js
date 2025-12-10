// src/ComedyClub.js
import React, { useState, useEffect, useMemo } from 'react';
import styles from './Voting.module.css';

const API_URL = 'https://annonymous-zeta.vercel.app/api';

const ComedyClub = () => {
    const [candidates, setCandidates] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCandidateId, setSelectedCandidateId] = useState(null);
    const [successMsg, setSuccessMsg] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    // 1. Fetch Candidates from Backend
    const fetchCandidates = async () => {
        try {
            const response = await fetch(`${API_URL}/candidates`);
            const data = await response.json();
            setCandidates(data);
            setIsLoading(false);
        } catch (error) {
            console.error("Error fetching candidates:", error);
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCandidates();
    }, []);

    const totalVotes = useMemo(() => {
        return candidates.reduce((sum, c) => sum + (c.votes || 0), 0);
    }, [candidates]);

    // Handlers
    const openModal = () => {
        setSelectedCandidateId(null);
        setSuccessMsg('');
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    const handleSelect = (id) => {
        setSelectedCandidateId(id);
    };

    // 2. Submit Vote to Backend
    const submitVote = async () => {
        if (!selectedCandidateId) return;

        try {
            const response = await fetch(`${API_URL}/vote`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ candidateId: selectedCandidateId })
            });

            if (response.ok) {
                const result = await response.json();
                
                // Show success message using name from backend response
                setSuccessMsg(`Voted for ${result.candidate.name}! 🎉`);
                
                // Refresh list to get updated vote counts
                fetchCandidates();

                // Close modal after delay
                setTimeout(() => {
                    closeModal();
                }, 1500);
            } else {
                console.error("Vote failed");
            }
        } catch (error) {
            console.error("Error submitting vote:", error);
        }
    };

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            closeModal();
        }
    };

    return (
        <div className={styles.pageWrapper}>
            <div className={`${styles.emojiBg} ${styles.e1}`}>😂</div>
            <div className={`${styles.emojiBg} ${styles.e2}`}>⭐</div>
            <div className={`${styles.emojiBg} ${styles.e3}`}>🎤</div>
            <div className={`${styles.emojiBg} ${styles.e4}`}>🎭</div>

            <div className={styles.totalVotesBadge}>
                Total Votes: <span>{totalVotes}</span>
            </div>

            <div className={styles.mainContainer}>
                <header className={styles.header}>
                    <h1 className={styles.title}>KÖMIKOS</h1>
                    <div className={styles.subtitle}>Comedy Club</div>
                    <div className={styles.tagline}>"Where Future Legends Find Their Voice"</div>
                </header>

                <div className={styles.voteBtnContainer}>
                    <button className={styles.mainVoteBtn} onClick={openModal}>
                        Cast Your Vote
                    </button>
                </div>

                <div className={styles.infoCard}>
                    <h3>Thanks for Participating!</h3>
                    <p>Click the button above to support your favorite comedian.</p>
                </div>
            </div>

            {/* Modal */}
            <div 
                className={`${styles.modalOverlay} ${isModalOpen ? styles.active : ''}`} 
                onClick={handleOverlayClick}
            >
                <div className={styles.modalContent}>
                    <button className={styles.closeBtn} onClick={closeModal}>&times;</button>
                    
                    <h2 className={styles.modalTitle}>Select Candidate</h2>
                    
                    {isLoading ? (
                        <p style={{textAlign:'center', color:'white'}}>Loading...</p>
                    ) : (
                        <div className={styles.candidateList}>
                            {candidates.map(candidate => (
                                <div 
                                    key={candidate._id} // Note: MongoDB uses _id
                                    className={`${styles.candidateItem} ${selectedCandidateId === candidate._id ? styles.selected : ''}`}
                                    onClick={() => handleSelect(candidate._id)}
                                >
                                    <span className={styles.cName}>{candidate.name}</span>
                                    <span className={styles.cRoll}>#{candidate.roll}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    <button 
                        className={`${styles.submitVoteBtn} ${selectedCandidateId && !successMsg ? styles.active : ''}`}
                        onClick={submitVote}
                        disabled={!selectedCandidateId || !!successMsg}
                    >
                        {successMsg ? 'Vote Recorded!' : 'Confirm Vote'}
                    </button>

                    {successMsg && (
                        <div className={styles.successMsg}>
                            {successMsg}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ComedyClub;