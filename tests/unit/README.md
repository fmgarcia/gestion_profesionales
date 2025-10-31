# Tests Unit

Esta carpeta contiene tests unitarios para el backend y frontend.

## Backend Unit Tests

Los tests unitarios del backend se encuentran en `backend/src/**/*.test.ts` y se ejecutan con Vitest:

```bash
cd backend
npm test
```

Ejemplo de estructura:

```typescript
import { describe, it, expect } from 'vitest';
import { hashPassword, comparePassword } from '../utils/password';

describe('Password Utils', () => {
  it('should hash password correctly', async () => {
    const password = 'test123';
    const hashed = await hashPassword(password);
    expect(hashed).not.toBe(password);
  });

  it('should compare password correctly', async () => {
    const password = 'test123';
    const hashed = await hashPassword(password);
    const isValid = await comparePassword(password, hashed);
    expect(isValid).toBe(true);
  });
});
```

## Frontend Unit Tests

Los tests unitarios del frontend se encuentran en `frontend/src/**/*.test.tsx` y se ejecutan con Vitest + Testing Library:

```bash
cd frontend
npm test
```

Ejemplo de estructura:

```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LoginPage } from './Login';

describe('LoginPage', () => {
  it('should render login form', () => {
    render(<LoginPage />);
    expect(screen.getByText('Iniciar Sesión')).toBeInTheDocument();
  });
});
```
