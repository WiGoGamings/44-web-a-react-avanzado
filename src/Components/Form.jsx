import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

const schema = yup.object().shape({
  fullname: yup.string()
    .required('El nombre es obligatorio'),
  email: yup.string()
    .email('Correo electrónico inválido')
    .required('El correo electrónico es obligatorio'),
  age: yup.number()
    .typeError('La edad debe ser un número positivo')
    .positive('La edad debe ser un número positivo')
    .integer('La edad debe ser un número entero')
    .required('La edad es obligatoria'),
  password: yup.string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .required('La contraseña es obligatoria'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password'), null], 'Las contraseñas deben coincidir')
    .required('Debes confirmar tu contraseña')
})

export const Form = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange'
  })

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

            {errors.fullname && <p className='text-red-500 text-sm mt-1'>{errors.fullname.message}</p>}
            <input
              type='text'
              placeholder='Correo Electrónico'
              {...register('email')}
              className='w-full rounded-md border border-gray-300 px-4 py-2 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition'
            />

            {errors.email && <p className='text-red-500 text-sm mt-1'>{errors.email.message}</p>}
            <input
              type='text'
              placeholder='Edad'
              {...register('age')}
              className='w-full rounded-md border border-gray-300 px-4 py-2 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition'
            />
            {errors.age && <p className='text-red-500 text-sm mt-1'>{errors.age.message}</p>}
            <input
              type='password'
              placeholder='Contraseña'
              {...register('password')}
              className='w-full rounded-md border border-gray-300 px-4 py-2 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition'
            />
            {errors.password && <p className='text-red-500 text-sm mt-1'>{errors.password.message}</p>}
            <input
              type='password'
              placeholder='Repetir Contraseña'
              {...register('confirmPassword')}
              className='w-full rounded-md border border-gray-300 px-4 py-2 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition'
            />
            {errors.confirmPassword && <p className='text-red-500 text-sm mt-1'>{errors.confirmPassword.message}</p>}

            <button type='submit' className='w-full rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700'>Registrar</button>
          </form>
        </div>
      </div>
    </>
  )
}
