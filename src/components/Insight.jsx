const Insight = ({ data }) => {
  if (!data.length) return null;

  const insights = [];

  const temps = data.map((d) => d.temp);
  const avg = temps.reduce((a, b) => a + b, 0) / temps.length;
  const max = Math.max(...temps);
  const min = Math.min(...temps);

  // 🔥 Temperature-based logic
  if (avg < 10) {
    insights.push("🥶 It's very cold. Stay warm and avoid going out too much.");
    insights.push("🧥 Wear heavy clothing and keep yourself protected.");
  }

  if (avg >= 10 && avg < 20) {
    insights.push("🌥️ Cool weather. A light jacket is recommended.");
  }

  if (avg >= 20 && avg < 30) {
    insights.push("😊 Great weather! Perfect time to go outside.");
  }

  if (avg >= 30) {
    insights.push("🔥 It's hot! Stay hydrated and avoid too much sun.");
    insights.push("🧴 Use sunscreen and consider carrying an umbrella.");
  }

  // 🔥 Best day logic
  const bestDay = data.reduce((prev, curr) =>
    curr.temp < prev.temp ? curr : prev
  );

  insights.push(
    `📅 Best day to go out: ${bestDay.day} (${bestDay.temp}°C)`
  );

  // 🔥 Temperature warning
  if (max - min > 10) {
    insights.push("⚠️ Big temperature changes this week. Dress accordingly.");
  }

  return (
    <div className="insight-box">
      {insights.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
};

export default Insight;