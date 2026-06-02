export default function Button({ text }) {
  return (
    <button className="px-4 py-2 text-sm bg-white text-black rounded-lg bold hover:bg-gray-800 hover:text-white transition whitespace-nowrap">
      {text}
    </button>
  );
}