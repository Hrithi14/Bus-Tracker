export const formatTime = (time: string): string => {
  return new Date(`2025-01-01T${time}`).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
};

export const calculateTimeDifference = (estimated: string, actual: string): number => {
  const estTime = new Date(`2025-01-01T${estimated}`);
  const actTime = new Date(`2025-01-01T${actual}`);
  return Math.round((actTime.getTime() - estTime.getTime()) / (1000 * 60));
};

export const formatDelay = (delay: number): string => {
  if (delay === 0) return 'On time';
  if (delay > 0) return `${delay}m late`;
  return `${Math.abs(delay)}m early`;
};