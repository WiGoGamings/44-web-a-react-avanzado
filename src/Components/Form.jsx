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
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange'
  })

  const onSubmit = (data) => {
    console.log(data)
  }

  return (
    <>
      <div className='min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 py-12 text-slate-100'>
        <div className='mx-auto w-full max-w-lg'>
          <div className='relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8'>
            <div className='pointer-events-none absolute -top-24 right-6 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl' />
            <div className='pointer-events-none absolute -bottom-24 left-6 h-40 w-40 rounded-full bg-fuchsia-500/15 blur-3xl' />

            <div className='relative z-10 space-y-3 text-center'>
              <span className='inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.4em] text-cyan-100/80'>
                registro 2026
              </span>
              <h1 className='text-3xl font-semibold tracking-tight text-transparent sm:text-4xl bg-gradient-to-r from-cyan-200 via-sky-200 to-fuchsia-200 bg-clip-text'>
                Registro De Usuario
              </h1>
              <p className='text-sm text-slate-300'>
                Completa los datos para crear tu cuenta.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className='relative z-10 mt-6 space-y-4'>
              <input
                type='text'
                placeholder='Nombre Completo'
                {...register('fullname')}
                className='w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-base text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-300/70'
              />

              {errors.fullname && <p className='mt-1 text-sm text-red-500'>{errors.fullname.message}</p>}
              <input
                type='text'
                placeholder='Correo Electrónico'
                {...register('email')}
                className='w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-base text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-300/70'
              />

              {errors.email && <p className='mt-1 text-sm text-red-500'>{errors.email.message}</p>}
              <input
                type='text'
                placeholder='Edad'
                {...register('age')}
                className='w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-base text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-300/70'
              />
              {errors.age && <p className='mt-1 text-sm text-red-500'>{errors.age.message}</p>}
              <input
                type='password'
                placeholder='Contraseña'
                {...register('password')}
                className='w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-base text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-300/70'
              />
              {errors.password && <p className='mt-1 text-sm text-red-500'>{errors.password.message}</p>}
              <input
                type='password'
                placeholder='Repetir Contraseña'
                {...register('confirmPassword')}
                className='w-full rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-base text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-300/70'
              />
              {errors.confirmPassword && <p className='mt-1 text-sm text-red-500'>{errors.confirmPassword.message}</p>}

              <button
                type='submit'
                className='w-full rounded-2xl border border-cyan-200/40 bg-cyan-200/10 px-4 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-100 transition hover:border-cyan-200/70 hover:bg-cyan-200/20'
              >
                Registrar
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
