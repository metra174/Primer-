import React, { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Phone, Lock, LogIn } from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

const MOCK_PHONE = '932417474';
const MOCK_PIN = '93241';

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
      if (phone !== MOCK_PHONE || pin !== MOCK_PIN) {
        throw new Error('Número de telefone ou PIN inválido.');
      }
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      onLoginSuccess();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isLoading || !phone || !pin) return;

    setError('');
    setIsLoading(true);

    try {
      await handleLogin();
      // Navigation will be handled by the parent App component's state change
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro ao entrar.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleRecovery = (e: React.MouseEvent) => {
      e.preventDefault();
      // In a real app, this would navigate to a recovery screen
      alert('Funcionalidade de recuperação em breve!');
  };

  return (
    <div className="min-h-screen bg-dark-primary font-sans flex flex-col justify-center items-center p-4 max-w-lg mx-auto">
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full"
        >
            <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-white">
                    TULU <span className="text-tulu-blue">PAY</span>
                </h1>
                <p className="text-text-secondary mt-2">A sua carteira digital. Simples e segura.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                    <input
                      type="tel"
                      placeholder="Número de telefone"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full bg-dark-secondary border border-dark-tertiary rounded-lg py-3 pl-10 pr-4 text-text-primary focus:ring-2 focus:ring-tulu-blue focus:outline-none"
                      disabled={isLoading}
                    />
                </div>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                    <input
                      type="password"
                      placeholder="PIN de Acesso"
                      value={pin}
                      maxLength={5}
                      onChange={e => setPin(e.target.value)}
                      className="w-full bg-dark-secondary border border-dark-tertiary rounded-lg py-3 pl-10 pr-4 text-text-primary focus:ring-2 focus:ring-tulu-blue focus:outline-none"
                      disabled={isLoading}
                    />
                </div>
                
                {error && <p className="text-danger text-sm text-center h-5">{error}</p>}

                <motion.button 
                  type="submit" 
                  className="w-full bg-tulu-blue hover:bg-tulu-blue-light text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: (isLoading || !phone || !pin) ? 1 : 1.02 }}
                  whileTap={{ scale: (isLoading || !phone || !pin) ? 1 : 0.98 }}
                  disabled={isLoading || !phone || !pin}
                >
                  {isLoading ? (
                    <>
                      <motion.div 
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      />
                      <span>A entrar...</span>
                    </>
                  ) : (
                    <>
                      <LogIn size={20} />
                      Entrar
                    </>
                  )}
                </motion.button>
            </form>
            <p className="text-center text-text-secondary text-xs mt-6">
                Esqueceu o seu PIN? <a href="#" onClick={handleRecovery} className="font-semibold text-tulu-blue-light hover:underline">Recuperar</a>
            </p>
        </motion.div>
    </div>
  );
};

export default LoginScreen;