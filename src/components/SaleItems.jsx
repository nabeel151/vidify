function SaleItems({ name, Icon }) {
  return (
    <li className="flex items-center justify-between p-2 rounded hover:bg-gray-200">
      
      {/* Left side: icon + text */}
      <div className="flex items-center gap-2">
        <Icon size={16} />
        <span>{name}</span>
      </div>

    </li>
  );
}

export default SaleItems;