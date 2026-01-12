type Cards = {
  phase: string;
  date: string | null;
};

const Card = ({ phase, date }: Cards) => {
  return (
    <div className="px-4 py-3 border border-white/10 rounded-md text-white text-center neon-white">
      <p className="text-sm opacity-70">
        {date ? new Date(date).toLocaleDateString() : 'N/A'}
      </p>
      <p className="text-lg">{phase}</p>
    </div>
  );
};

export default Card;
