import { PROVIDERS, type ProviderFilter } from '../../../constants/games';

type Props = {
  provider: ProviderFilter;
  onProviderChange: (v: ProviderFilter) => void;
};

export function ProviderSelect({ provider, onProviderChange }: Props) {
  return (
    <select
      value={provider}
      onChange={(e) => onProviderChange(e.target.value as ProviderFilter)}
      className="h-11 rounded-md border border-gray-300 bg-white px-3 text-sm"
    >
      {PROVIDERS.map((p) => (
        <option key={p.value} value={p.value}>
          {p.label}
        </option>
      ))}
    </select>
  );
}
