import React from 'react'
import { motion } from "framer-motion"

const InkLoader = () => {

    const dots = [0, 1, 2]
    return (

        <div className='h-64 flex flex-col items-center justify-center'>
            <div className='flex gap-3 mt-10'>
                {dots.map((i) => (
                    <motion.div key={i} className='w-4 h-4 bg-indigo-700 rounded-full'
                        animate={{ y: [0, -8, 0] }}
                        transition={{
                            repeat: Infinity,
                            duration: 0.9,
                            delay: i * 0.12
                        }}
                    />
                ))}
            </div>
        </div>
    )
}

export default InkLoader
