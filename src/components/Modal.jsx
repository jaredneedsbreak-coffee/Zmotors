import React from "react";

const Modal = ({ isOpen, onClose, title, children, actions }) => {
	if (!isOpen) return null;

	return (
		<>
			{/* Backdrop */}
			<div
				className="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300"
				onClick={onClose}
			/>

			{/* Modal */}
			<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
				<div
					className="bg-gray-800 text-white rounded-lg shadow-2xl max-w-md w-full transform transition-all duration-300"
					onClick={(e) => e.stopPropagation()}
				>
					{/* Header */}
					<div className="flex items-center justify-between p-6 border-b border-gray-700">
						<h2 className="text-2xl font-bold">{title}</h2>
						<button
							onClick={onClose}
							className="text-gray-400 hover:text-white transition-colors duration-200"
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

					{/* Body */}
					<div className="p-6">{children}</div>

					{/* Footer with Actions */}
					{actions && (
						<div className="flex gap-3 p-6 border-t border-gray-700">
							{actions.map((action, index) => (
								<button
									key={index}
									onClick={() => {
										action.onClick();
										if (action.closeOnClick !== false) onClose();
									}}
									className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${
										action.variant === "primary"
											? "bg-blue-600 hover:bg-blue-700 text-white"
											: "bg-gray-700 hover:bg-gray-600 text-gray-100"
									}`}
								>
									{action.label}
								</button>
							))}
						</div>
					)}
				</div>
			</div>
		</>
	);
};

export default Modal;
