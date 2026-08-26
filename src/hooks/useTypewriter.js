import { useState, useEffect } from 'react';

/**
 * Simple typewriter effect hook
 * @param {string} text - Text to type out
 * @param {number} speed - Typing speed in milliseconds
 * @param {boolean} start - Whether to start typing
 * @returns {Object} - Display text and status
 */

const useTypewriter = (text = '', speed = 50, start = true) => {
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!start || index >= text.length) {
      if (index >= text.length && text.length > 0) {
        setIsComplete(true);
      }
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayText((prev) => prev + text.charAt(index));
      setIndex((prev) => prev + 1);
    }, speed);

    return () => clearTimeout(timeout);
  }, [index, text, speed, start]);

  const reset = () => {
    setDisplayText('');
    setIndex(0);
    setIsComplete(false);
  };

  return { text: displayText, isComplete, reset };
};

export default useTypewriter;