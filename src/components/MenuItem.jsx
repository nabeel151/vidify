

function MenuItem({name, Icon}) {
  return (
    <li className="flex items-center gap-2 hover:bg-gray-200 p-2 rounded">
          <Icon size={16} />
          {name}
    </li>
  )
}

export default MenuItem