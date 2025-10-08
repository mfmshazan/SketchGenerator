import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const LandingPage = () => {
  const navigate = useNavigate()

  return (
   
    <main className="min-h-[calc(100vh-120px)] flex items-center justify-center px-6 py-20">
      <motion.div
      initial = {{opacity:0, y:30}}
      animate = {{opacity:1, y:0}}
      >

      <div className="w-full max-w-3xl text-center rounded-2xl bg-gradient-to-b from-blue-900 to-blue-950 p-12 shadow-lg">
        <h1 className="m-0 text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-300 text-[clamp(2.25rem,5vw,4.5rem)] leading-none font-extrabold drop-shadow-[0_8px_30px_rgba(124,92,255,0.12)]">
          AI Sketch Generator
        </h1>

        <p className="mt-4 text-slate-300 text-lg">Turn simple prompts into creative sketches instantly. Fast, playful, and surprisingly powerful.</p>

        <div className="mt-8 flex justify-center">
          <button
            onClick={() => navigate('/generate')}
            aria-label="Generate a sketch"
            className="inline-flex items-center gap-3 px-6 py-3 text-base font-semibold rounded-full text-slate-900 bg-gradient-to-r from-violet-400 to-cyan-300 shadow-[0_8px_24px_rgba(124,92,255,0.24)] hover:translate-y-[-4px] transform transition duration-200"
          >
            <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
            Generate
          </button>
        </div>
      </div>
      </motion.div>
    </main>
  )
}

export default LandingPage
