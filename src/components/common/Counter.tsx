interface CounterProps {
  value: number;
  onChange: (value: number) => void;
  unit?: string;
  min?: number;
  step?: number;
}

export function Counter({ value, onChange, unit = '', min = 0, step = 1 }: CounterProps) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => onChange(Math.max(min, value - step))}
        className="w-12 h-12 rounded-xl bg-gray-100 active:bg-gray-200 flex items-center justify-center text-2xl font-medium touch-manipulation select-none"
      >
        −
      </button>
      <div className="min-w-[60px] text-center">
        <span className="text-2xl font-bold">{value}</span>
        {unit && <span className="text-sm text-gray-500 ml-1">{unit}</span>}
      </div>
      <button
        onClick={() => onChange(value + step)}
        className="w-12 h-12 rounded-xl bg-emerald-600 active:bg-emerald-700 text-white flex items-center justify-center text-2xl font-medium touch-manipulation select-none"
      >
        +
      </button>
    </div>
  );
}
