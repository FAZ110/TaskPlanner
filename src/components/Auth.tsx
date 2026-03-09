import React, { useState } from 'react'
import { supabase } from '../supabaseClient';

const Auth = () => {

    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLogin, setIsLogin] = useState(true);
    const [message, setMessage] = useState('');

    const handleAuth = async(e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');

        try {
            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({ email, password });
                if (error) throw error;
            } else {
                const { error } = await supabase.auth.signUp({ email, password });
                if (error) throw error;
                setMessage('Check your email for the confirmation link!');
            }
        } catch (error: any) {
            setMessage(error.error_description || error.message);
        } finally {
            setIsLoading(false);
        }
    }

  return (
        <div className="min-h-screen flex items-center justify-center bg-main p-4">
            <div className="w-full max-w-md bg-surface p-8 rounded-2xl shadow-xl border border-surface-light">
                <h1 className="text-2xl font-bold text-text-light text-center mb-6">
                    {isLogin ? 'Welcome Back' : 'Create an Account'}
                </h1>
                
                <form onSubmit={handleAuth} className="space-y-4">
                    <div>
                        <label className="text-sm text-secondary mb-1 block">Email</label>
                        <input 
                            type="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-surface-light border border-surface-light focus:border-accent rounded-lg p-3 text-text-light outline-none transition-colors"
                            required
                        />
                    </div>
                    <div>
                        <label className="text-sm text-secondary mb-1 block">Password</label>
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-surface-light border border-surface-light focus:border-accent rounded-lg p-3 text-text-light outline-none transition-colors"
                            required
                        />
                    </div>
                    
                    {message && <p className="text-sm text-accent text-center">{message}</p>}

                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className="w-full bg-accent hover:bg-accent-hover text-white font-medium py-3 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                    >
                        {isLoading ? 'Loading...' : (isLogin ? 'Sign In' : 'Sign Up')}
                    </button>
                </form>

                <p className="text-center text-sm text-secondary mt-6">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button 
                        onClick={() => setIsLogin(!isLogin)} 
                        className="text-accent hover:text-accent-hover font-medium cursor-pointer"
                    >
                        {isLogin ? 'Sign Up' : 'Sign In'}
                    </button>
                </p>
            </div>
        </div>
  )
}

export default Auth