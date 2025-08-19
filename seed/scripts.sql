-- Habilitar extensão (caso ainda não tenha)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Inserir usuários com UUIDs fixos e senha "Teste@123" (hashado com bcrypt)
INSERT INTO "User" (id, email, cpf, password, roles, "createdAt")
VALUES
  (
    'e07439fd-962b-4111-b523-1cccadbe59b9',
    'owner@example.com',
    '12345678900',
    '$argon2id$v=19$m=32768,t=2,p=1$RF85/KAhAkt8YaQWT6T/HA$45p/HleU1KUfehy+znymxwl+iH2fuTOXbaulYm/RW1Q',
    ARRAY['OWNER']::"UserRole"[],
    NOW()
  ),
  (
    '7ad62015-3de3-4844-90a8-19dbd5b7b711',
    'admin@example.com',
    '98765432100',
    '$argon2id$v=19$m=32768,t=2,p=1$RF85/KAhAkt8YaQWT6T/HA$45p/HleU1KUfehy+znymxwl+iH2fuTOXbaulYm/RW1Q',
    ARRAY['ADMIN']::"UserRole"[],
    NOW()
  ),
  (
    '8ff11801-01c4-4bca-a915-bc7ad36fbb99',
    'member@example.com',
    '45678912300',
    '$argon2id$v=19$m=32768,t=2,p=1$RF85/KAhAkt8YaQWT6T/HA$45p/HleU1KUfehy+znymxwl+iH2fuTOXbaulYm/RW1Q',
    ARRAY['MEMBER']::"UserRole"[],
    NOW()
  ),
  (
    '0393e3cd-3c03-4f05-9183-b169bccba09a',
    'multirole@example.com',
    '78912345600',
    '$argon2id$v=19$m=32768,t=2,p=1$RF85/KAhAkt8YaQWT6T/HA$45p/HleU1KUfehy+znymxwl+iH2fuTOXbaulYm/RW1Q',
    ARRAY['OWNER', 'ADMIN', 'MEMBER']::"UserRole"[],
    NOW()
  );
