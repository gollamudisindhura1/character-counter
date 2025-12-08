import React, { useState } from 'react';
import type { CharacterCounterProps } from '../../types';
import { TextInput } from '../TextInput/TextInput';
import { StatsDisplay } from '../StatsDisplay/StatsDisplay';

export const CharacterCounter: React.FC<CharacterCounterProps> = ({
  minWords = 25,
  maxWords = 500,
  // you can change this in App.tsx later
}) => {
  // This is the only piece of state in the whole app
  const [text, setText] = useState<string>("");

  // Calculate everything from the text
  const characterCount = text.length;

  const wordCount = text.trim() === ""
    ? 0
    : text.trim().split(/\s+/).length;

  // Average reading speed = 225 words per minute
  const readingTimeInMinutes = wordCount === 0 ? 0 : wordCount / 225;

  const stats = {
    characterCount,
    wordCount,
    readingTime: readingTimeInMinutes
  };

  const progressPercentage = maxWords === 0 ? 0 : (wordCount / maxWords) * 100;

  return (
    <div>
      
      <TextInput onTextChange={setText} />

    
      <StatsDisplay stats={stats} showReadingTime={true} />

      
      <div className="progress-container">
        <div className="progress-text">
          Word Goal: {wordCount} / {maxWords} words
          {wordCount < minWords && (
            <span style={{ color: '#dc2626', marginLeft: '8px' }}>
              (Minimum {minWords} words required)
            </span>
          )}
          {wordCount > maxWords && (
            <span style={{ color: '#dc2626', marginLeft: '8px' }}>
              (Exceeded limit!)
            </span>
          )}
        </div>

        <div className="progress-bar">
  <div
    className="progress-fill"
    style={{ width: `${Math.min(progressPercentage, 100)}%` }}
  />
</div>
      </div>
    </div>
  );
};