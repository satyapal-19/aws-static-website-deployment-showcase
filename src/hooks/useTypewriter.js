import { useEffect, useState } from "react";

export default function useTypewriter(words, typingSpeed = 90, deletingSpeed = 45, pause = 1500) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];

    const timeout = window.setTimeout(
      () => {
        if (!isDeleting) {
          const nextText = currentWord.slice(0, displayText.length + 1);
          setDisplayText(nextText);

          if (nextText === currentWord) {
            window.setTimeout(() => setIsDeleting(true), pause);
          }
        } else {
          const nextText = currentWord.slice(0, displayText.length - 1);
          setDisplayText(nextText);

          if (nextText.length === 0) {
            setIsDeleting(false);
            setWordIndex((currentIndex) => (currentIndex + 1) % words.length);
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => window.clearTimeout(timeout);
  }, [deletingSpeed, displayText, isDeleting, pause, typingSpeed, wordIndex, words]);

  return displayText;
}
