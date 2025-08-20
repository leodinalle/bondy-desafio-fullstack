import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Welcome() {
  const navigate = useNavigate()
  const user = (() => {
    try { return JSON.parse(localStorage.getItem('user') || 'null') } catch { return null }
  })()

  return (
    <div style={{ maxWidth: 560, margin: '64px auto', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <h1>Bem-vindo 👋</h1>
      {user ? (
        <>
          <p><strong>Nome:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Empresa:</strong> {user.company || '-'}</p>
        </>
      ) : <p>Nenhum usuário logado.</p>}
      <button
        onClick={() => { localStorage.removeItem('user'); navigate('/') }}
        style={{ marginTop: 16, padding: 10 }}
      >
        Sair
      </button>
    </div>
  )
}
