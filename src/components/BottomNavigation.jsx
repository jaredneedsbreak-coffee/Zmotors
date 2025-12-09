import React from "react";

const BottomNavigation = ({ items, onItemClick, activeItem }) => {
	return (
		<div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 z-40 safe-area-inset-bottom">
			<div className="flex justify-around items-center min-h-16 max-w-screen-md mx-auto">
				{items.map((item, index) => (
					<button
						key={index}
						onClick={() => onItemClick(item.id)}
						className={`flex flex-col items-center justify-center flex-1 h-16 transition-colors duration-200 active:bg-gray-700 ${
							activeItem === item.id
								? "text-yellow-400"
								: "text-gray-400 hover:text-white"
						}`}
						title={item.label}
						aria-label={item.label}
						aria-current={activeItem === item.id ? "page" : undefined}
					>
						<div className="text-2xl mb-1 pointer-events-none select-none">{item.icon}</div>
						<span className="text-xs font-semibold pointer-events-none select-none">{item.label}</span>
					</button>
				))}
			</div>
		</div>
	);
};

export default BottomNavigation;
