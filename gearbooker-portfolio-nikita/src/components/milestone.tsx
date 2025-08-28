type Props = {
  organisation: string;
  titel: string;
  start: string;
  end: string;
  beschreibung: string;
};

export default function Milestone({
  organisation,
  titel,
  start,
  end,
  beschreibung,
}: Props) {
  return (
    <div className="flex flex-col p-4 border border-gray-300 rounded-lg mb-4 w-3/4">
      <h5 className="font-bold text-lg">{organisation}</h5>
      <h5 className="font-semibold text-md text-gray-700 mb-2">{titel}</h5>
      <div className="flex flex-row items-center mb-2">
        <p>Start: {start}</p>
        <p className="mx-2"> - </p>
        <p>End: {end}</p>
      </div>
      <p className="text-gray-600">{beschreibung}</p>
    </div>
  );
}
