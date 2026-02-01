type Props = {
  step: number;
  total: number;
};

export default function ProgressBar({ step, total }: Props) {
  const percent = (step / total) * 100;

  return (
    <div className="w-full mb-6">
      <div className="flex justify-between text-xs text-gray-500 mb-2">
        <span>Step {step}</span>
        <span>{total} Steps</span>
      </div>
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
