// src/App.tsx
import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import Calendar from './components/Calendar';
import Auth from './components/Auth';
import type { Session } from '@supabase/supabase-js';
import { Toaster } from 'react-hot-toast';

function App() {
    const [session, setSession] = useState<Session | null>(null);
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        // 1. Check if they are already logged in when the app loads
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setIsChecking(false);
        });

        // 2. Listen for login/logout events
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

        return () => subscription.unsubscribe();
    }, []);

    // Show a blank screen (or a spinner) for the split second we are checking their status
    if (isChecking) return <div className="min-h-screen bg-main flex items-center justify-center text-secondary">Loading...</div>;

    // The Bouncer Logic
    if (!session) {
        return <Auth />;
    }

    return (
        <div>
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: '#2A2A2A',
                  color: '#E0E0E0',     
                  border: '1px solid #3A3A3A',
                }
              }}
            
            />
            {/* Optional: Add a simple logout button at the very top of the app */}
            <div className="max-w-6xl mx-auto px-8 pt-4 flex justify-end">
                <button 
                    onClick={() => supabase.auth.signOut()}
                    className="text-sm text-secondary hover:text-red-500 transition-colors cursor-pointer"
                >
                    Sign Out
                </button>
            </div>
            
            <Calendar />
        </div>
    );
}

export default App;