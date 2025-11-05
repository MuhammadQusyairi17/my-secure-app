import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useRouter } from 'next/router'

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function login() {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return alert(error.message)
    router.push('/dashboard')
  }

  async function signup() {
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) return alert(error.message)
    alert('Cek email untuk verifikasi!')
  }

  return (
    <div style={{ padding: 30 }}>
      <h1>Login / Daftar Akun</h1>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} /><br/><br/>
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} /><br/><br/>
      <button onClick={login}>Login</button>
      <button onClick={signup} style={{ marginLeft: 10 }}>Daftar</button>
    </div>
  )
}
