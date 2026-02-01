import { useState } from 'react';
import { Mail } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function EmailSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const { error } = await supabase
        .from('email_signups')
        .insert([{ email }]);

      if (error) {
        if (error.code === '23505') {
          setMessage('This email is already registered.');
        } else {
          setMessage('Something went wrong. Please try again.');
        }
        setStatus('error');
      } else {
        setMessage('Thank you for signing up! We\'ll notify you when we launch.');
        setStatus('success');
        setEmail('');
      }
    } catch {
      setMessage('Something went wrong. Please try again.');
      setStatus('error');
    }
  };

  return (
    <div className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            disabled={status === 'loading'}
            className="w-full pl-12 pr-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg
                     text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500
                     transition-all duration-300 backdrop-blur-sm"
          />
        </div>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="px-8 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-medium
                   rounded-lg hover:from-cyan-500 hover:to-blue-500 transition-all duration-300
                   disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105
                   hover:shadow-lg hover:shadow-cyan-500/50"
        >
          {status === 'loading' ? 'Sending...' : 'Notify Me'}
        </button>
      </form>
      {message && (
        <p className={`mt-4 text-sm text-center transition-opacity duration-300 ${
          status === 'success' ? 'text-cyan-400' : 'text-red-400'
        }`}>
          {message}
        </p>
      )}
    </div>
  );
}
