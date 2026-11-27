export default function StatusBadge(
  { status }: { status: string },
) {

  let colour =
    'bg-gray-500';

  if (status === 'AVAILABLE')
    colour = 'bg-green-600';

  if (status === 'OPEN')
    colour = 'bg-yellow-500';

  if (status === 'IN_PROGRESS')
    colour = 'bg-blue-600';

  if (status === 'CONFIRMED')
    colour = 'bg-green-600';

  if (status === 'ISSUED')
    colour = 'bg-purple-600';

  return (
    <span
      className={`${colour} text-white px-2 py-1 rounded text-sm`}
    >
      {status}
    </span>
  );
}
