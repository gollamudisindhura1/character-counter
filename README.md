# Lab 2 - State & Events

## Overview

In this lab we are creating an interactive character counter application that demonstrates state management and event handling in React. The application will allow users to input text and see real-time statistics about their input, including character count, word count, and reading time. This lab focuses on state management, event handling, and component interaction using React hooks.

## Features

- Real-time character, word, and reading time counting
- Reading time displayed 
- Progress bar showing word count

## How to Run
- npm install 
- npm run dev

## Reflection Questions
1. How did you handle state updates when the text changed?
- I updated the state every time the user typed something. I used useState, and the text area called a function on each change, which stored the new text in state.
2. What considerations did you make when calculating reading time?
- Used the industry-standard average of 225 words per minute
- Converted total minutes into minutes:seconds format 
- Rounded to the nearest second using Math.round(minutes * 60)

3. How did you ensure the UI remained responsive during rapid text input?
- Used a controlled callback pattern: onChange directly calls setText

4. What challenges did you face when implementing the statistics calculations?
- Initially word count was wrong when multiple spaces or newlines existed → fixed with text.trim().split(/\s+/)
Reading time showed decimals → rewrote logic to convert to minutes:seconds

