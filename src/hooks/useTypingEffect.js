import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook for typewriter text effect
 * @param {string[]} words - Array of words to cycle through
 * @param {Object} options - Configuration options
 * @param {number} options.speed - Typing speed in milliseconds (default: 100)
 * @param {number} options.delay - Delay before starting (default: 500)
 * @param {number} options.pause - Pause between words (default: 2000)
 * @param {boolean} options.loop - Whether to loop through words (default: true)
 * @param {boolean} options.delete - Whether to delete and retype (default: true)
 * @returns {Object} - Current text and typing state
 */

const useTypingEffect = (words = [], options = {}) => {
  const {
    speed = 100,
    delay = 500,
    pause = 2000,
    loop = true,
    delete: shouldDelete = true,
  } = options;

  const [currentText, setCurrentText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const timeoutRef = useRef(null);
  const isMounted = useRef(true);

  // Cleanup timeouts on unmount
  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!words.length) return;

    const currentWord = words[wordIndex];
    const isDeletingState = isDeleting;

    const typeEffect = () => {
      if (!isMounted.current) return;

      setIsTyping(true);

      // Current word length
      const wordLength = currentWord.length;
      const currentTextLength = currentText.length;

      if (!isDeletingState && currentTextLength < wordLength) {
        // Typing forward
        const nextChar = currentWord[currentTextLength];
        setCurrentText((prev) => prev + nextChar);
        timeoutRef.current = setTimeout(typeEffect, speed);
      } else if (isDeletingState && currentTextLength > 0) {
        // Deleting backward
        setCurrentText((prev) => prev.slice(0, -1));
        timeoutRef.current = setTimeout(typeEffect, speed / 2);
      } else if (!isDeletingState && currentTextLength === wordLength) {
        // Word complete - pause before deleting
        setIsComplete(true);
        setIsTyping(false);
        if (shouldDelete) {
          timeoutRef.current = setTimeout(() => {
            if (isMounted.current) {
              setIsDeleting(true);
              setIsComplete(false);
              timeoutRef.current = setTimeout(typeEffect, speed);
            }
          }, pause);
        } else {
          // If not deleting, move to next word
          timeoutRef.current = setTimeout(() => {
            if (isMounted.current) {
              const nextIndex = (wordIndex + 1) % words.length;
              if (!loop && nextIndex === 0) {
                // If not looping and we've reached the end
                return;
              }
              setWordIndex(nextIndex);
              setCurrentText('');
              setIsDeleting(false);
              setIsComplete(false);
              timeoutRef.current = setTimeout(typeEffect, delay);
            }
          }, pause);
        }
      } else if (isDeletingState && currentTextLength === 0) {
        // Deletion complete - move to next word
        setIsDeleting(false);
        setIsTyping(false);
        setIsComplete(false);
        const nextIndex = (wordIndex + 1) % words.length;
        if (!loop && nextIndex === 0) {
          // If not looping and we've reached the end
          return;
        }
        setWordIndex(nextIndex);
        timeoutRef.current = setTimeout(() => {
          if (isMounted.current) {
            timeoutRef.current = setTimeout(typeEffect, delay);
          }
        }, delay);
      }
    };

    // Start typing after initial delay
    timeoutRef.current = setTimeout(typeEffect, delay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [words, wordIndex, isDeleting, currentText, speed, delay, pause, loop, shouldDelete]);

  // Reset function
  const reset = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setCurrentText('');
    setIsTyping(false);
    setIsDeleting(false);
    setWordIndex(0);
    setIsComplete(false);
  };

  // Skip to next word
  const skip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    const nextIndex = (wordIndex + 1) % words.length;
    setWordIndex(nextIndex);
    setCurrentText('');
    setIsDeleting(false);
    setIsTyping(false);
    setIsComplete(false);
  };

  return {
    text: currentText,
    isTyping,
    isDeleting,
    isComplete,
    wordIndex,
    totalWords: words.length,
    currentWord: words[wordIndex] || '',
    reset,
    skip,
  };
};

export default useTypingEffect;