function MoodDisplay({ mood }) {
  return (
    <div style={styles.box}>
      <h2>Your mood today:</h2>
      <p style={styles.mood}>{mood}</p>
    </div>
  );
}

const styles = {
  box: {
    marginTop: "20px",
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    display: "inline-block",
    minWidth: "200px",
  },
  mood: {
    fontSize: "24px",
    fontWeight: "bold",
  },
};

export default MoodDisplay;
