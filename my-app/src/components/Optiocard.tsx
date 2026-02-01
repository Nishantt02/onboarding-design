type Props = {
  label: string;
  selected: boolean;
  onClick: () => void;
};

export default function OptionCard({ label, selected, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`
        p-4 rounded-2xl border text-sm font-medium
        flex items-center justify-center
        transition-all duration-300
        ${
          selected
            ? "bg-green-50 border-green-500 text-green-700 scale-105 shadow"
            : "bg-white border-gray-200 hover:border-green-400 hover:shadow-sm"
        }
      `}
    >
      {label}
    </button>
  );
}
