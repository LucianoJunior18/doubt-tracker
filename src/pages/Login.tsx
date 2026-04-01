import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getUserByEmail, registerUser } from '../services/authService'
import { Mail, Lock, AlertCircle } from 'lucide-react'
import studentImg from '../assets/undraw_deep-work_muov.svg'

export function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [isRegistering, setIsRegistering] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      if (isRegistering) {
        const existing = await getUserByEmail(email)
        if (existing) {
          setError('Este e-mail já está cadastrado.')
          return
        }
        const newUser = await registerUser(email, password)
        login(newUser)
        navigate('/')
      } else {
        const user = await getUserByEmail(email)
        if (!user) {
          setError('E-mail não encontrado.')
          return
        }
        if (user.password !== password) {
          setError('Senha incorreta.')
          return
        }
        login(user)
        navigate('/')
      }
    } catch {
      setError('Erro ao conectar com o servidor. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full flex">

      {/* Lado esquerdo */}
      <div className="hidden md:flex w-1/2 relative overflow-hidden items-center justify-center" style={{ background: 'linear-gradient(135deg, #1e40af, #3b82f6, #6366f1)' }}>
        <style>{`
          @keyframes floatImg { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-16px)} }
          .float-img { animation: floatImg 4s ease-in-out infinite }
          @keyframes float1 { 0%,100%{transform:translate(0,0) rotate(0deg)} 50%{transform:translate(30px,-30px) rotate(180deg)} }
          @keyframes float2 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-20px,40px)} }
          @keyframes float3 { 0%,100%{transform:translate(0,0) rotate(0deg)} 50%{transform:translate(40px,20px) rotate(90deg)} }
          .shape1{animation:float1 8s ease-in-out infinite}
          .shape2{animation:float2 10s ease-in-out infinite}
          .shape3{animation:float3 7s ease-in-out infinite}
        `}</style>

        <div className="shape1 absolute top-16 left-16 w-32 h-32 rounded-2xl bg-white/10 border border-white/20" />
        <div className="shape2 absolute bottom-24 right-16 w-48 h-48 rounded-full bg-white/10 border border-white/20" />
        <div className="shape3 absolute top-1/2 right-24 w-20 h-20 bg-white/10 border border-white/20 rotate-45" />
        <div className="shape1 absolute bottom-16 left-24 w-16 h-16 rounded-xl bg-white/15 border border-white/25" />
        <div className="shape3 absolute bottom-40 left-40 w-24 h-24 rounded-2xl bg-white/10 border border-white/20 rotate-12" />

        <div className="relative z-10 text-center text-white px-8">
          <div className="float-img mb-6">
            <img
              src={studentImg}
              alt="Estudante"
              className="w-72 mx-auto drop-shadow-2xl"
            />
          </div>
          <h2 className="text-5xl font-bold mb-2">Doubt-Tracker</h2>
          <p className="text-blue-100 text-1xl leading-relaxed max-w-xs mx-auto">
            Anote suas dúvidas durante os estudos e nunca mais esqueça o que precisa resolver.
          </p>
          <div className="flex justify-center gap-6 mt-6">
            <div className="text-center">
              <p className="text-3xl font-bold">100%</p>
              <p className="text-1xl text-blue-200">Gratuito</p>
            </div>
          </div>
        </div>
      </div>

      {/* Lado direito */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            {isRegistering ? 'Criar conta' : 'Bem-vindo de volta'}
          </h1>
          <p className="text-gray-400 text-sm mb-8">
            {isRegistering
              ? 'Preencha os dados para criar sua conta.'
              : 'Insira seus dados para acessar suas dúvidas.'}
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-gray-600 mb-1">
                E-mail
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  autoComplete="off"
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  required
                  className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-medium text-gray-600 mb-1">
                Senha
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  autoComplete="off"
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 px-3 py-2 rounded-lg text-sm">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-2.5 rounded-lg text-sm cursor-pointer transition-colors"
            >
              {loading ? 'Aguarde...' : isRegistering ? 'Criar conta' : 'Entrar'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-6">
            {isRegistering ? 'Já tem uma conta?' : 'Não tem uma conta?'}{' '}
            <button
              onClick={() => { setIsRegistering(!isRegistering); setError(null) }}
              className="text-blue-600 font-semibold hover:underline cursor-pointer"
            >
              {isRegistering ? 'Entrar' : 'Cadastrar'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}