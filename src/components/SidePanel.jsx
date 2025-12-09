import React from "react";

const SidePanel = ({ isOpen, onClose, title, children }) => {
	return (
		<>
			{/* Backdrop */}
			{isOpen && (
				<div
					className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
					onClick={onClose}
					role="presentation"
				/>
			)}

			{/* Side Panel */}
			<div
				className={`fixed top-0 left-0 h-full w-64 md:w-80 bg-gray-800 text-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 safe-area-inset-left ${
					isOpen ? "translate-x-0" : "-translate-x-full"
				}`}
				role="navigation"
				aria-label="Side navigation"
			>
				<div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-700 sticky top-0 bg-gray-800 z-10">
					<h2 className="text-lg md:text-2xl font-bold truncate pr-4">{title}</h2>
					<button
						onClick={onClose}
						className="text-gray-400 hover:text-white transition-colors duration-200 flex-shrink-0"
						aria-label="Close menu"
					>
						<svg
							className="w-6 h-6"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M6 18L18 6M6 6l12 12"
							/>
						</svg>
					</button>
				</div>
				<div className="p-4 md:p-6 overflow-y-auto h-[calc(100vh-80px)]">
					{children}
				</div>
			</div>
		</>
	);
};

export default SidePanel;
