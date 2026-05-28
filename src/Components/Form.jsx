import { useForm } from 'react-hook-form'

export const Form = () => {
  const { register, handleSubmit } = useForm()

  const onSubmit = (data) => {
    console.log(data)
  }
  return (
    <>
      <div className='min-h-screen bg-gray-100 flex items-center justify-center px-4'>
        <div className='w-full max-w-md rounded-xl bg-white p-6 shadow-lg sm:p-8'>
          <h1 className='text-2xl font-bold text-center text-blue-700'>Registro De Usuario</h1>
          <form onSubmit={handleSubmit(onSubmit)} className='mt-6 space-y-4'>
            <input
              type='text'
              placeholder='Nombre Completo'
              {...register('fullname')}
              className='w-full rounded-md border border-gray-300 px-4 py-2 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition'
            />

            <input
              type='text'
              placeholder='Correo Electrónico'
              {...register('email')}
              className='w-full rounded-md border border-gray-300 px-4 py-2 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition'
            />

            <input
              type='text'
              placeholder='Edad'
              {...register('age')}
              className='w-full rounded-md border border-gray-300 px-4 py-2 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition'
            />

            <input
              type='password'
              placeholder='Contraseña'
              {...register('password')}
              className='w-full rounded-md border border-gray-300 px-4 py-2 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition'
            />

            <input
              type='password'
              placeholder='Repetir Contraseña'
              {...register('confirmPassword')}
              className='w-full rounded-md border border-gray-300 px-4 py-2 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition'
            />

            <button type='submit' className='w-full rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700'>Registrar</button>
          </form>
        </div>
      </div>
    </>
  )
}
