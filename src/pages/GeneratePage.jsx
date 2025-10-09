import React, { useState } from 'react'
import IdeaForm from '../components/IdeaForm'
import ImagePreview from '../components/ImagePreview'
import InkLoader from '../components/InkLoader'
import OpenAI from "openai"

const GeneratePage = () => {
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleGenerate = async (prompt) => {
    console.log(prompt)

    try {
      setLoading(true)
      setImage(null)
      setError("")

      // const resp = await fetch('https://openrouter.ai/api/v1',
      //   api_key=import.meta.env.VITE_SKETCH_OPENROUTER_API_KEY, {
      //   method: 'POST',
      //   headers: {
      //     Authorization: `Bearer ${import.meta.env.VITE_SKETCH_OPENROUTER_API_KEY}`,
      //     'HTTP-Referer': 'http://localhost:5173',
      //     'X-Title': 'AI Sketch Generator',
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     model: 'openai/gpt-4o',
      //     messages: [
      //       {
      //         role: 'user', 
      //         content: `Create a unique picture based on this prompt ${prompt}. The picture must be clean and high contrasted, suitable for body ink. Prefer black and white, with no text or background, and in sketch format.`,
      //       },
      //     ],
      //     modalities: ["images", "text"],
      //   }),
      // })

    
const client = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: import.meta.env.VITE_SKETCH_OPENROUTER_API_KEY,
      dangerouslyAllowBrowser: true,
      defaultHeaders: {
        "HTTP-Referer": "http://localhost:5173",
        "X-Title": "AI Sketch Generator",
      },
    })

    const completion = await client.chat.completions.create({
      model: "google/gemini-2.5-flash-image",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: `Create a unique sketch based on: ${prompt}` },
          ]
        }
      ]
    })
    console.log(completion)

    const imageUrl = completion?.choices?.[0]?.message?.images?.[0]?.image_url
    if (imageUrl) {
      setImage(imageUrl)
    } else {
      setError("No image returned from model.")
    }

  } catch (err) {
    console.error(err)
    setError("Failed to generate image. Check your API or model.")
  } finally {
    setLoading(false)
  }
}

  return (
    <main className='max-w-5xl mx-auto px-6 py-10'>
      <IdeaForm onGenerate={handleGenerate} />
      <div className='mt-8'>
        {loading ? <InkLoader label="Rendering your Image" /> : 
          <ImagePreview image={image} error={error} />}
      </div>
    </main>
  )
}

export default GeneratePage
