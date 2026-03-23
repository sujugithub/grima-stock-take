interface BadgeProps {
  children: React.ReactNode;
  color?: 'blue' | 'cyan' | 'amber' | 'gray' | 'emerald';
}

const colors = {
  blue: 'bg-blue-100 text-blue-700',
  cyan: 'bg-cyan-100 text-cyan-700',
  amber: 'bg-amber-100 text-amber-700',
  gray: 'bg-gray-100 text-gray-700',
  emerald: 'bg-emerald-100 text-emerald-700',
};

export function Badge({ children, color = 'gray' }: BadgeProps) {
  return (
    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${colors[color]}`}>
      {children}
    </span>
  );
}
