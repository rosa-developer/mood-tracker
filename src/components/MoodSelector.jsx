function MoodSelector({ onSelect }) {
  const moods = ["😊 Happy", "😐 Neutral", "😢 Sad", "😡 Angry"];

  return (
    <div>
      <h2>How are you feeling today?</h2>
      {moods.map((mood) => (
        <button
          key={mood}
          onClick={() => onSelect(mood)}
          style={styles.button}
        >
          {mood}
        </button>
      ))}
    </div>
  );
}

const styles = {
  button: {
    margin: "5px",
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "6px",
    border: "1px solid #ccc",
    backgroundColor: "white",
  },
};

export default MoodSelector;
