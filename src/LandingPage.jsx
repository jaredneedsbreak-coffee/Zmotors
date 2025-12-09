import React, { useState } from "react";
import Listing from "./Listing";
import NavBar from "./components/NavBar";
import SidePanel from "./components/SidePanel";
import Modal from "./components/Modal";
import BottomNavigation from "./components/BottomNavigation";

const LandingPage = () => {
	const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [activeNavItem, setActiveNavItem] = useState("home");

	const bottomNavItems = [
		{ id: "home", label: "Home", icon: "🏠" },
		{ id: "browse", label: "Browse", icon: "🔍" },
		{ id: "menu", label: "Menu", icon: "☰" },
		{ id: "profile", label: "Profile", icon: "👤" },
	];

	const handleBottomNavClick = (itemId) => {
		setActiveNavItem(itemId);
		if (itemId === "menu") {
			setIsSidePanelOpen(true);
		}
	};

	const modalActions = [
		{
			label: "Cancel",
			variant: "secondary",
			onClick: () => console.log("Cancel clicked"),
		},
		{
			label: "Confirm",
			variant: "primary",
			onClick: () => console.log("Confirm clicked"),
		},
	];

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 text-white flex flex-col pb-20 overflow-x-hidden">
			<header className="w-full">
				<NavBar />
				<div className="flex flex-col items-center justify-center py-8 md:py-20 px-4 md:px-0">
					<h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 md:mb-6 text-center leading-tight">
						Drive the Future with <span className="text-yellow-400">Zmotors</span>
					</h1>
					<p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 text-center max-w-2xl text-gray-200">
						Innovative. Reliable. Electric. Discover our latest models and experience the next generation of driving.
					</p>
					<div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-4 w-full sm:w-auto px-4 sm:px-0">
						<button
							onClick={() => setIsModalOpen(true)}
							className="px-6 md:px-8 py-2.5 md:py-3 bg-yellow-400 text-gray-900 font-bold rounded-lg hover:bg-yellow-500 active:bg-yellow-600 transition-colors duration-200 touch-manipulation"
						>
							Learn More
						</button>
						<button
							onClick={() => setIsSidePanelOpen(true)}
							className="px-6 md:px-8 py-2.5 md:py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors duration-200 touch-manipulation"
						>
							Open Menu
						</button>
					</div>
				</div>
			</header>
			<section id="about" className="py-12 md:py-16 bg-gray-800 px-4 md:px-0">
				<h2 className="text-2xl md:text-3xl font-bold text-center mb-4 md:mb-6">About Zmotors</h2>
				<p className="text-center max-w-2xl mx-auto text-base md:text-lg text-gray-200 px-4 md:px-0">
					Zmotors is committed to revolutionizing the automotive industry with cutting-edge electric vehicles. Our mission is to deliver sustainable mobility solutions without compromising on style or performance.
				</p>
			</section>
			<footer id="contact" className="bg-gray-900 py-8 md:py-10 text-center mt-auto px-4 md:px-0">
				<h2 className="text-xl md:text-2xl font-bold mb-2">Contact Us</h2>
				<p className="mb-2 text-sm md:text-base break-words">Email: info@zmotors.com | Phone: (123) 456-7890</p>
				<p className="text-gray-400 text-sm md:text-base">&copy; {new Date().getFullYear()} Zmotors. All rights reserved.</p>
			</footer>

			{/* Side Panel */}
			<SidePanel
				isOpen={isSidePanelOpen}
				onClose={() => setIsSidePanelOpen(false)}
				title="Navigation Menu"
			>
				<nav className="space-y-4">
					<a href="#home" className="block text-lg font-semibold hover:text-yellow-400 transition-colors">
						Home
					</a>
					<a href="#about" className="block text-lg font-semibold hover:text-yellow-400 transition-colors">
						About
					</a>
					<a href="#models" className="block text-lg font-semibold hover:text-yellow-400 transition-colors">
						Models
					</a>
					<a href="#contact" className="block text-lg font-semibold hover:text-yellow-400 transition-colors">
						Contact
					</a>
					<hr className="border-gray-600 my-4" />
					<a href="#settings" className="block text-lg font-semibold hover:text-yellow-400 transition-colors">
						Settings
					</a>
				</nav>
			</SidePanel>

			{/* Modal */}
			<Modal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				title="Welcome to Zmotors"
				actions={modalActions}
			>
				<p className="text-gray-300 mb-4">
					Discover the future of electric vehicles. Our cutting-edge technology and sustainable approach make us the leader in the automotive industry.
				</p>
				<p className="text-gray-300">
					Ready to experience the next generation of driving?
				</p>
			</Modal>

			{/* Bottom Navigation */}
			<BottomNavigation
				items={bottomNavItems}
				activeItem={activeNavItem}
				onItemClick={handleBottomNavClick}
			/>
		</div>
	);
};

export default LandingPage;
