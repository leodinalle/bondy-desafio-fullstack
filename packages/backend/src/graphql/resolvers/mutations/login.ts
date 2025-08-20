import { User } from '../../../models/User'
import bcrypt from 'bcrypt'

export const login = async (_parent, args) => {
  const { email, password } = args

  const user = await User.findOne({ email })
  if (!user) {
    throw new Error('Usuário não encontrado')
  }

  const ok = await bcrypt.compare(password, user.password)
  if (!ok) {
    throw new Error('Senha incorreta')
  }

  return user
}
