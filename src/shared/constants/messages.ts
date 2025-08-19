export const MESSAGE = {
  ERROR: {
    VALIDATION: {
      INVALID: (field: string) => `${field} é inválido`,
      REQUIRED: (field: string) => `${field} é obrigatório.`,
      CHAR_LENGTH: (field: string, n: number) =>
        `${field} deve ter ${n} caracteres`,
      CHAR_MAX: (field: string, n: number) =>
        `${field} deve ter ${n} ou menos caracteres`,
      CHAR_MIN: (field: string, n: number) =>
        `${field} deve ter ${n} ou mais caracteres`,
      CHAR_LENGTH_BETWEEN: (field: string, min: number, max: number) =>
        `${field} deve ter entre ${min} e ${max} caracteres`,
      CHAR_TWO_LENGTHS: (field: string, min: number, max: number) =>
        `${field} deve ter ${min} ou ${max} caracteres`,
    },
    DEFAULT: {
      INTERNAL_SERVER_ERROR: 'Erro interno do servidor',
      VALIDATION_ERROR: 'Erro de validação',
    },
    AUTH: {
      INCORRECT_CREDENTIALS: 'Usuário ou senha inválidos. Por favor, verifique se digitou corretamente o CPF e a senha.',
    },
    USER: {
      NOT_FOUND: 'Usuário não encontrado.',
    },
  },
  SUCCESS: {
    AUTH: {
      LOGIN: 'Login realizado com sucesso',
    },
    HEALTH: {
      OK: 'Serviço está funcionando normalmente',
    },
  },
};
