import { div, p } from 'framer-motion/client'
import React from 'react'

const ImagePreview = ({image, error}) => {

    if(error){
        return <p className='text-red-700'>{error}</p>
    }

    if(!image){
        return(
            <div className='h-64 border-2 border-slate-700/60 mt-10 text-slate-400 rounded-2xl grid place-items-center'>
                waiting for your prompt
            </div>
        )
    }
  return (
    <div className='bg-white rounded-2xl mt-10 p-6'>
      <img src={image} alt="Generated Image" 
      className='w-full object-cover rounded-xl'
      />
    </div>
  )
}

export default ImagePreview
