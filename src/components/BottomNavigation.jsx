import React from "react";

const BottomNavigation = ({ items, onItemClick, activeItem }) => {
	return (
		<div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 z-40">
			<div className="flex justify-around items-center h-16 max-w-screen-md mx-auto">
				{items.map((item, index) => (
					<button
						key={index}
						onClick={() => onItemClick(item.id)}
						className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-200 ${
							activeItem === item.id
								? "text-yellow-400"
								: "text-gray-400 hover:text-white"
						}`}
						title={item.label}
					>
						<div className="text-2xl mb-1">{item.icon}</div>
						<span className="text-xs font-semibold">{item.label}</span>
					</button>
				))}
			</div>
		</div>
	);
};

export default BottomNavigation;
