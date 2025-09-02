export function NavIcon({ btnName, value, icon: Icon }) {
  return (
    <button className="flex flex-col items-center space-x-2 bg-gray-100 w-30 h-17 p-2 rounded-md cursor-pointer">
        <div className="relative">
            {value !== undefined && (
                <span className="absolute -top-2 ml-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                {value >= 99 ? "99+" : value}
                </span>
            )}
            <Icon className="text-white bg-black rounded-full p-2 w-10 h-10" />
        </div>
        <div className="text-sm mr-2">{btnName}</div>
    </button>
  );
}