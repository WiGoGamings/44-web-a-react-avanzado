import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import axios from 'axios'
import { useReducer, useState } from 'react'
import { useUser } from './hooks/useUser'

const schema = yup.object().shape({
	userInput: yup
		.string()
		.min(3, 'La pregunta debe tener al menos 3 caracteres')
		.required('La pregunta es obligatoria')
})

const initialState = {
messages: []

    // Define tu estado inicial aquí
}

const reducer = (state, action) => {
    switch (action.type) {
        case 'ADD_MESSAGE': 
            return {
                ...state,
                messages: [...state.messages, action.payload]
            }
        default:
            return state
    }
}

export const App = () => {
	const { register, handleSubmit, formState: { errors } } = useForm({
		resolver: yupResolver(schema)
	})
	const [response, setResponse] = useState('')
	const [loading, setLoading] = useState(false)
  const [state, dispatch] = useReducer(reducer, initialState)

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
			<main className='relative min-h-screen overflow-hidden bg-[#0a0f1c] px-4 py-10 text-slate-100'>
				<div className='absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.18),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.16),transparent_28%),linear-gradient(180deg,#020617_0%,#0b1120_45%,#111827_100%)]' />
				<div className='absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:28px_28px] opacity-30' />

				<section className='relative mx-auto w-full max-w-3xl overflow-hidden rounded-[28px] border border-slate-800/80 bg-slate-900/70 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl'>
					<div className='absolute -left-16 top-16 h-44 w-44 rounded-full bg-cyan-400/15 blur-3xl' />
					<div className='absolute -right-10 bottom-10 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl' />

					<div className='relative z-10 border-b border-slate-800/80 px-6 py-5 sm:px-8'>
						<div className='flex items-center justify-between gap-4'>
							<div className='space-y-2'>
								<div className='inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.35em] text-cyan-200'>
									<span className='h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.8)]' />
									meta ai mode
								</div>
								<h1 className='text-3xl font-semibold tracking-tight text-transparent bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text sm:text-4xl'>
									ChatBot
								</h1>
								<p className='max-w-xl text-sm leading-6 text-slate-400 sm:text-base'>
									Pregunta al asistente y recibe respuestas claras, técnicas y directas.
								</p>
							</div>

							<div className='hidden rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-right sm:block'>
								<p className='text-[10px] uppercase tracking-[0.3em] text-slate-500'>Estado</p>
								<p className='mt-1 font-mono text-sm text-slate-200'>
									{loading ? 'processing...' : 'system-ready'}
								</p>
							</div>
						</div>
					</div>

					<div className='relative z-10 grid gap-6 px-6 py-6 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]'>
						<form onSubmit={handleSubmit(handlePregunta)} className='space-y-5'>
							<div className='space-y-2'>
								<label className='block text-xs font-medium uppercase tracking-[0.3em] text-slate-500'>
									Entrada
								</label>
								<div className='rounded-2xl border border-slate-800 bg-slate-950/80 p-2 shadow-inner'>
									<input
										type='text'
										{ ...register('userInput') }
										placeholder='Escribe tu pregunta...'
										className='w-full rounded-xl border border-transparent bg-transparent px-4 py-3 font-mono text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/60'
									/>
								</div>
								{errors.userInput && (
									<p className='text-sm text-rose-400'>{errors.userInput.message}</p>
								)}
							</div>

							<button
								type='submit'
								className='w-full rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 px-4 py-3 text-sm font-semibold uppercase tracking-[0.28em] text-white transition hover:scale-[1.01] hover:from-cyan-400 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-60'
								disabled={loading}
							>
								{loading ? 'Generando...' : 'Preguntar'}
							</button>

							<div className='rounded-2xl border border-slate-800 bg-slate-950/70 p-4'>
								<p className='text-[11px] font-medium uppercase tracking-[0.3em] text-slate-500'>
									Sugerencias
								</p>
								<div className='mt-3 flex flex-wrap gap-2'>
									<span className='rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300'>
										Explica React Hooks
									</span>
									<span className='rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300'>
										Crea una API REST
									</span>
									<span className='rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300'>
										Mejora este codigo
									</span>
								</div>
							</div>
						</form>

						<div className='rounded-2xl border border-slate-800 bg-slate-950/85 p-5'>
							<div className='mb-4 flex items-center justify-between'>
								<p className='text-[11px] font-medium uppercase tracking-[0.3em] text-slate-500'>
									Respuesta
								</p>
								<div className='flex items-center gap-2'>
									<div className='h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.8)]' />
									<span className='text-[11px] uppercase tracking-[0.25em] text-slate-500'>
										live
									</span>
								</div>
							</div>

							<div className='min-h-[220px] rounded-xl border border-slate-800 bg-[#020617] p-4'>
								<p className='whitespace-pre-wrap font-mono text-sm leading-7 text-slate-200'>
									{loading ? 'Generando respuesta...' : response || 'Aun no hay respuesta.'}
								</p>
							</div>
						</div>
					</div>
				</section>
			</main>
           
		</>
	)
}
