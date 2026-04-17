/**
 * Authentication Module
 */
import { supabase } from './api.js';

export const initAuth = async () => {
    if (!supabase) return null;
    
    const { data: { session } } = await supabase.auth.getSession();
    return session;
};

export const handleLogin = async (email, password) => {
    if (!supabase) {
        // Mock login for demo if no Supabase configured
        console.warn("Supabase not configured. Using demo session.");
        return { user: { email, user_metadata: { full_name: 'Demo Vendor' } } };
    }

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) throw error;
    return data;
};

export const logout = async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    window.location.reload();
};
