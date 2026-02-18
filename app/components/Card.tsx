import { memo } from "react";

type CardProps = {
  phase: string;
  date: string | null;
};

const Card = memo(({ phase, date }: CardProps) => {
  return (
    <div className="px-4 py-3 border border-white/10 rounded-md text-white text-center neon-white">
      <p className="text-sm opacity-70">
        {date ? new Date(date).toLocaleDateString() : 'N/A'}
      </p>
      <p className="text-lg">{phase}</p>
    </div>
  );
});

Card.displayName = "Card";

export default Card;
