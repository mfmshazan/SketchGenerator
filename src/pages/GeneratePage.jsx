import React, { useState } from 'react'
import IdeaForm from '../components/IdeaForm';
import ImagePreview from '../components/ImagePreview';
import InkLoader from '../components/InkLoader';

const GeneratePage = () => {

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (prompt) => {
    console.log(prompt);

    try {
      setLoading(true);
      setImage(null);
      setError("");
    }
    catch (err) {
      console.error(err);
      setError("Failed to generate image. Check your API/Model");
    }
    finally {
      setLoading(false);
    }
    //OpenRouter
    const resp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_SKETCH_OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'http://localhost:5173/',
        'X-Title': 'AI Sketch Generator',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o',
        messages: [
          {
            role: 'user',
            content: `Create a unique picture based on this prompt ${prompt}. the picture must be clean and higg contrasted with suitable for body ink.Prefer with black and white with no texts and background. I need a picture in skect format`,
          },
        ],
        //ask for image
        modelities: ["images", "text"]
      }),
    });

    const text = await resp.text();

    if (!text) throw new Error("Empty response from model");

    const data = JSON.parse(text)
    console.log(data);

    //google/gemini-2.5-flash-image-preview

  }
  return (
    <main className='max-w-5xl mx-auto px-6 py-10'>
      <IdeaForm onGenerate={handleGenerate} />

      <div className='mt-8'>
        {loading ? <InkLoader lable="Rendering your Image" /> :
          <ImagePreview image={image} error={error} />}
      </div>
    </main>
  )
}

export default GeneratePage
