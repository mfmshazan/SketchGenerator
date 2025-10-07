import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
	return (
		<header className="w-full py-4 px-6 bg-transparent">
			<div className="max-w-6xl mx-auto flex items-center justify-between">
				<Link to="/" className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-cyan-300">Sketch</Link>

				<nav className="px-3 py-2 rounded-md text-sm font-medium text-white bg-blue-900 transition">
					<Link to="/generate" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800/60">Try Now</Link>
				</nav>
			</div>
		</header>
	)
}

export default Header
