import React, { useEffect, useState } from 'react';

const App = () => {
    const [workoutLog, setWorkoutLog] = useState(() => {
        // Load the workoutLog from localStorage if available.
        const savedLog = localStorage.getItem('workoutLog');
        return savedLog ? JSON.parse(savedLog) : [];
    });

    useEffect(() => {
        // Save workoutLog to localStorage whenever it changes.
        localStorage.setItem('workoutLog', JSON.stringify(workoutLog));
    }, [workoutLog]);

    useEffect(() => {
        const interval = setInterval(() => {
            console.log('Logging workout data...');  // This would be your actual logging logic
        }, 1000);

        // Cleanup interval on unmount to prevent memory leaks
        return () => clearInterval(interval);
    }, []);

    const handleAddWorkout = (workout) => {
        setWorkoutLog(prevLog => [...prevLog, workout]);
    };

    return (
        <div>
            <h1>Workout Log</h1>
            <button onClick={() => handleAddWorkout({ type: 'Push-ups', date: new Date() })}>Add Push-ups</button>
            <button onClick={() => setWorkoutLog([])}>Clear Workout Log</button>
            <h2>BACk HOME</h2>
            <ul>
                {workoutLog.map((entry, index) => (<li key={index}>{entry.type} - {entry.date.toString()}</li>))}
            </ul>
        </div>
    );
};

export default App;