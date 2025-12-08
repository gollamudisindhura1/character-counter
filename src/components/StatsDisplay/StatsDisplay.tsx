import type { StatsDisplayProps } from "../../types";

export const StatsDisplay : React.FC<StatsDisplayProps> = ({
  stats,
  showReadingTime = true
}) =>{
  const formatTime = (minutes: number) => {

    if (minutes < 1) return "< 1 min";
    const mins = Math.floor(minutes);
    const secs = Math.round((minutes - mins) * 60);
    return secs > 0 ? `${mins}:${secs.toString().padStart(2, '0')} min` : `${mins} min`;
  };

  return (
    <div>
      <div className ="stas-grid">
        <div className = "stat-card">
          <div className="stat-number">{stats.characterCount}</div>
          <div className="stat-label">Characters</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.wordCount}</div>
          <div className="stat-label">Words</div>
        </div>
        {showReadingTime && (
          <div className="stat-card">
            <div className="stat-number">{formatTime(stats.readingTime)}</div>
            <div className="stat-label">Reading Time</div>
          </div>
        )}

      </div>
    </div>

  );

  
};