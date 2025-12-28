import { useState, useEffect } from "react";
import MoodSelector from "./components/MoodSelector";
import MoodDisplay from "./components/MoodDisplay";

function App() {
  const [mood, setMood] = useState("");

  // Load saved mood on first render
  useEffect(() => {
    const saved = localStorage.getItem("mood");
    if (saved) setMood(saved);
  }, []);

  // Save mood whenever it changes
  useEffect(() => {
    if (mood) {
      localStorage.setItem("mood", mood);
    }
  }, [mood]);

  return (
    <div style={styles.container}>
      <h1>Daily Mood Tracker</h1>

      <MoodSelector onSelect={setMood} />

      {mood ? (
        <MoodDisplay mood={mood} />
      ) : (
        <p>Select your mood to begin</p>
      )}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
};

export default App;
