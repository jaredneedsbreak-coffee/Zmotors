import React from "react";

const Modal = ({ isOpen, onClose, title, children, actions }) => {
	if (!isOpen) return null;

	return (
		<>
			{/* Backdrop */}
			<div
				className="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300"
				onClick={onClose}
				role="presentation"
			/>

			{/* Modal */}
			<div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-0">
				<div
					className="bg-gray-800 text-white rounded-lg shadow-2xl w-full max-w-md max-h-[90vh] md:max-h-none overflow-y-auto transform transition-all duration-300"
					onClick={(e) => e.stopPropagation()}
					role="dialog"
					aria-modal="true"
					aria-labelledby="modal-title"
				>
					{/* Header */}
					<div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-700 sticky top-0 bg-gray-800 z-10">
						<h2 id="modal-title" className="text-xl md:text-2xl font-bold truncate pr-4">
							{title}
						</h2>
						<button
							onClick={onClose}
							className="text-gray-400 hover:text-white transition-colors duration-200 flex-shrink-0"
							aria-label="Close modal"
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
					<div className="p-4 md:p-6 text-sm md:text-base">{children}</div>

					{/* Footer with Actions */}
					{actions && (
						<div className="flex flex-col-reverse md:flex-row gap-2 md:gap-3 p-4 md:p-6 border-t border-gray-700 sticky bottom-0 bg-gray-800 z-10">
							{actions.map((action, index) => (
								<button
									key={index}
									onClick={() => {
										action.onClick();
										if (action.closeOnClick !== false) onClose();
									}}
									className={`flex-1 px-3 md:px-4 py-2 md:py-2.5 rounded-lg font-semibold transition-colors duration-200 touch-manipulation ${
										action.variant === "primary"
											? "bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white"
											: "bg-gray-700 hover:bg-gray-600 active:bg-gray-500 text-gray-100"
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
