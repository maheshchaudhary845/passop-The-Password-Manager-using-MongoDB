import React from 'react'

const Navbar = () => {
    return (
        <nav className="flex justify-between h-12 items-center px-6">
            <div className="logo min-[435px]:text-2xl text-xl font-bold bg-slate-900 rounded-full p-1">
                <span className="text-cyan-400">&lt;</span>pass
                <span className="text-cyan-400">OP&gt;</span></div>
            <ul className="min-[435px]:flex hidden gap-6 font-semibold ">
                <li><a href="/">Home</a></li>
                <li><a href="/">About</a></li>
                <li><a href="/">Contact</a></li>
            </ul>
        </nav>
    )
}

export default Navbar