import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'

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

  const handlePregunta = (data) => {
    console.log(data)
  }

  return (
    <>
      <main className='min-h-screen bg-slate-100 px-4 py-10 text-slate-900'>
        <section className='mx-auto w-full max-w-xl space-y-6 rounded-2xl bg-white p-6 shadow-lg'>
          <header className='space-y-2 text-center'>
            <h1 className='text-3xl font-semibold tracking-tight'>ChatBot</h1>
            <p className='text-sm text-slate-500'>Pregunta al ChatBot</p>
          </header>

          <form onSubmit={handleSubmit(handlePregunta)} className='space-y-4'>
            <input
              type='text'
              { ...register('userInput') }
              placeholder='Escribe tu pregunta...'
              className='w-full rounded-lg border border-slate-200 px-4 py-2 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-400'
            />

            {errors.userInput && <p className='text-sm text-red-500'>{errors.userInput.message}</p>}
            <button className='w-full rounded-lg bg-blue-600 py-2 text-white transition hover:bg-blue-700'>
              Preguntar
            </button>
          </form>
        </section>
      </main>
    </>
  )
}
