import React, { useState, useRef, ChangeEvent, KeyboardEvent, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock } from 'lucide-react';

interface PinModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

const CORRECT_PIN = '1234';

const PinModal: React.FC<PinModalProps> = ({ onClose, onSuccess }) => {
  const [pin, setPin] = useState<string[]>(['', '', '', '']);
  const [error, setError] = useState('');
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const { value } = e.target;
    // Allow only single digit numbers
    if (/^[0-9]$/.test(value) || value === '') {
      const newPin = [...pin];
      newPin[index] = value;
      setPin(newPin);

      if (value !== '' && index < 3) {
        inputsRef.current[index + 1]?.focus();
      }
      
      const completedPin = newPin.join('');
      if (completedPin.length === 4) {
        verifyPin(completedPin);
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && pin[index] === '' && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const verifyPin = (fullPin: string) => {
    if (fullPin === CORRECT_PIN) {
      setError('');
      onSuccess();
    } else {
      setError('PIN incorreto. Tente novamente.');
      setTimeout(() => {
        setPin(['', '', '', '']);
        inputsRef.current[0]?.focus();
        setError('');
      }, 1000);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-dark-secondary rounded-2xl p-6 w-full max-w-xs relative text-center"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-text-primary">
          <X size={24} />
        </button>
        <div className="mx-auto w-12 h-12 rounded-full bg-tulu-blue/20 flex items-center justify-center mb-4">
            <Lock className="text-tulu-blue-light" />
        </div>
        <h2 className="text-xl font-bold mb-2">Confirmar Transação</h2>
        <p className="text-text-secondary mb-6">Insira o seu PIN de segurança.</p>

        <div className="flex justify-center gap-3 mb-4">
          {pin.map((digit, index) => (
            <input
              key={index}
              ref={el => { inputsRef.current[index] = el; }}
              type="password"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`w-12 h-14 bg-dark-tertiary border-2 rounded-lg text-center text-2xl font-bold text-text-primary focus:ring-2 focus:ring-tulu-blue focus:outline-none transition-all ${error ? 'border-danger animate-shake' : 'border-dark-tertiary'}`}
              style={{ animation: error ? 'shake 0.5s' : 'none' }}
              onAnimationEnd={(e) => (e.currentTarget.style.animation = 'none')}
            />
          ))}
        </div>

        {error && <p className="text-danger text-sm h-5">{error}</p>}
      </motion.div>
    </div>
  );
};

export default PinModal;