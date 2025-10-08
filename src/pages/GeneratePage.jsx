import React from 'react'
import IdeaForm from '../components/IdeaForm';
import ImagePreview from '../components/ImagePreview';
import InkLoader from '../components/InkLoader';

const GeneratePage = () => {

  const handleGenerate = (prompt) => {
    console.log(prompt)
  }
  return (
    <main className='max-w-5xl mx-auto px-6 py-10'>
      <IdeaForm onGenerate ={handleGenerate}/>
      <ImagePreview/>
      <InkLoader/>
    </main>
  )
}

export default GeneratePage
