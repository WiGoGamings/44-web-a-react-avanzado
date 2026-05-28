import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import axios from 'axios'
import { useState } from 'react'

const schema = yup.object().shape({
  userInput: yup
  .string()
  .min(3, 'La pregunta debe tener al menos 3 caracteres')
  .required('La pregunta es obligatoria')
})

export const App = () => {

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  })
  //estado que guarda la respuesta de gemma2
  const [response, setResponse] = useState('')
   const [loading, setLoading] = useState(false)

  const handlePregunta = async (data) => { 
    console.log(data)
    setLoading(true)
    try {
      const res = await axios.post('http://localhost:11434/api/generate', { 
        model: 'gemma2',
        prompt: data.userInput,
        stream: false
      })
      setResponse(res.data.response)  
    } catch (error) {
      console.error('Error al enviar la pregunta:', error)
      } finally {
        setLoading(false)
    }
  }

  return (
    <>
      <main className='min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 py-12 text-slate-100'>
        <div className='mx-auto w-full max-w-3xl'>
          <section className='relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-10'>
            <div className='pointer-events-none absolute -top-32 right-10 h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl' />
            <div className='pointer-events-none absolute -bottom-28 left-8 h-56 w-56 rounded-full bg-fuchsia-500/15 blur-3xl' />

            <header className='space-y-4'>
              <span className='inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1 text-[10px] uppercase tracking-[0.4em] text-cyan-100/80'>
                conversacion 2026
              </span>
              <div className='space-y-2'>
                <h1 className='text-4xl font-semibold tracking-tight text-transparent sm:text-5xl bg-gradient-to-r from-cyan-200 via-sky-200 to-fuchsia-200 bg-clip-text'>
                  ChatBot
                </h1>
                <p className='text-sm text-slate-300 sm:text-base'>
                  Pregunta directa. Respuesta limpia. Flujo creativo sin ruido.
                </p>
              </div>
            </header>

            <form onSubmit={handleSubmit(handlePregunta)} className='mt-8 space-y-4'>
              <label className='text-xs uppercase tracking-[0.35em] text-slate-400'>
                tu pregunta
              </label>
              <div className='flex flex-col gap-3 sm:flex-row'>
                <input
                  type='text'
                  { ...register('userInput') }
                  placeholder='Escribe tu pregunta...'
                  className='w-full flex-1 rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-base text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-300/70'
                />
                <button
                  className='rounded-2xl border border-cyan-200/40 bg-cyan-200/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-100 transition hover:border-cyan-200/70 hover:bg-cyan-200/20 disabled:cursor-not-allowed disabled:opacity-60'
                  disabled={loading}
                >
                  {loading ? 'Generando...' : 'Enviar'}
                </button>
              </div>

              {errors.userInput && <p className='text-sm text-rose-300'>{errors.userInput.message}</p>}

              <div className='flex flex-wrap gap-2 pt-2 text-[11px] text-slate-400'>
                <span className='rounded-full border border-white/10 px-3 py-1'>modo: claro</span>
                <span className='rounded-full border border-white/10 px-3 py-1'>tono: humano</span>
                <span className='rounded-full border border-white/10 px-3 py-1'>salida: breve</span>
              </div>
            </form>

            <div className='mt-8 rounded-2xl border border-white/10 bg-slate-950/60 p-5 text-sm text-slate-200'>
              <p className='text-[11px] uppercase tracking-[0.3em] text-slate-400'>respuesta</p>
              <p className='mt-3 whitespace-pre-wrap text-slate-100'>
                {loading ? 'Generando respuesta...' : response || 'Aun no hay respuesta.'}
              </p>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
