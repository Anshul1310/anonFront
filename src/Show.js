// src/CandidateVoteCount.js
import React from 'react';
import styles from './Show.module.css';

const CandidateVoteCount = ({ name, roll, votes }) => {
    return (
        <div className={styles.cardContainer}>
            <div>
                <div className={styles.name}>{name}</div>
                <div className={styles.rollNumber}>#{roll}</div>
            </div>
            
            <div className={styles.voteBox}>
                <span className={styles.count}>{votes}</span>
                <span className={styles.label}>Votes</span>
            </div>
        </div>
    );
};

export default CandidateVoteCount;