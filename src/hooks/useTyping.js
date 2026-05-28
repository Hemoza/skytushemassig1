import { useEffect, useState } from 'react';

export default function useTyping(words, speed = 75, pause = 1400) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const timeout = window.setTimeout(
      () => {
        if (!isDeleting) {
          setText(current.slice(0, text.length + 1));
          if (text === current) setIsDeleting(true);
        } else {
          setText(current.slice(0, text.length - 1));
          if (text === '') {
            setIsDeleting(false);
            setWordIndex((index) => index + 1);
          }
        }
      },
      isDeleting ? speed / 1.8 : text === current ? pause : speed
    );

    return () => window.clearTimeout(timeout);
  }, [isDeleting, pause, speed, text, wordIndex, words]);

  return text;
}
