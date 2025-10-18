const colors = {
  blue: 'bg-blue-500',
  gray: 'bg-gray-500',
  green: 'bg-green-500',
  red: 'bg-red-500',
};

export default function Button({ color, children, onClick }) {
  return (
    <button className={`p-1 text-white rounded cursor-pointer ${colors[color] ?? ''}`} onClick={onClick}>
      {children}
    </button>
  );
}
