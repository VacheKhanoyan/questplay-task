export default function GameDetails({
  name,
  provider,
}: {
  name: string;
  provider: string;
}) {
  return (
    <div className="p-4">
      <h3 className="text-sm font-semibold text-gray-900 truncate" title={name}>
        {name}
      </h3>
      <p className="text-xs text-gray-500 mt-1">{provider}</p>
    </div>
  );
}
