import React, { useState } from 'react'

const IdeaForm = ({onGenerate}) => {

    const [val, setVal] = useState("")

    const submit = (e) => {
        e.preventDefault();
       
        const idea = val.trim();
        if(!idea) return;

        onGenerate(idea);
    }
    return (
        <form onSubmit={submit} className=" flex flex-col md:flex-row  gap-3">
            <input
                value={val}
                onChange={(e) => setVal(e.target.value)}
                placeholder="Generate Image Here..."
                className=" flex-1 rounded-2xl border-2 border-slate-700/60 px-4 py-3 text-black placeholder-slate-400 focus:outline-none focus:ring-2 ring-blue-500 focus:border-transparent transition"
            />

            <button
                type="submit"
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl font-semibold text-slate-900 bg-gradient-to-r from-violet-400 to-cyan-300 shadow-lg hover:scale-[1.02] active:scale-100 transition transform">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M12 2l4 7-4 7-4-7 4-7z"/>
                    <path d="M12 22V13"/>
                </svg>
                Generate a Image
            </button>

        </form>
    )
}

export default IdeaForm
