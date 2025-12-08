import type { StatsDisplayProps } from "../../types";

export const StatsDisplay : React.FC<StatsDisplayProps> = ({
  stats,
  showReadingTime = true
}) =>{
  const formatTime = (minutes: number) => {
    const totalSeconds = Math.round(minutes * 60);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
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