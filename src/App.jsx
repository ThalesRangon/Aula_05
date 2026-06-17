import React, { useState } from 'react';
import { Mail, Lock } from 'lucide-react';
import './styles/global.css';

import Container from './components/Container';
import MainForm from './components/MainForm';
import DefaultInput from './components/DefaultInput';
import DefaultButton from './components/DefaultButton';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login com:', { email, password });
  };

  return (
    <Container>
      <MainForm>
        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
        >
          <DefaultInput
            type="email"
            placeholder="Seu e-mail"
            icon={<Mail size={20} />}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <DefaultInput
            type="password"
            placeholder="Sua senha"
            icon={<Lock size={20} />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <DefaultButton type="submit">Entrar</DefaultButton>
        </form>
      </MainForm>
    </Container>
  );
}

export default App;
