import bcrypt from 'bcrypt';

// Encriptar (para el registro)
export const createHash = password => bcrypt.hashSync(password, bcrypt.genSaltSync(10));

// Validar (para el login)
export const isValidPassword = (user, password) => bcrypt.compareSync(password, user.password);