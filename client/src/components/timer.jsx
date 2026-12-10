//timer, counts down frim secinds and calls ends whne ir reaches 0
import { useEffect, useState } from 'react';

export default function Timer({ seconds, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(seconds);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return undefined;
    }

    // Wait one second, then take one second off
    const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);

    // Cancel the timer if the page closes
    return () => clearTimeout(timerId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const secs = String(timeLeft % 60).padStart(2, '0');

  return <p className='timer'>{minutes}:{secs}</p>;
}