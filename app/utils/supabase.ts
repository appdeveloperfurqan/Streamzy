
// Mocked Supabase client to allow the app to run without valid credentials.
// The user requested to skip Supabase integration for now.

const mockSupabase = {
    auth: {
        getSession: async () => ({ data: { session: null }, error: null }),
        onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => { } } } }),
        signInWithPassword: async () => ({ data: { session: null }, error: { message: 'Supabase integration disabled' } }),
        signUp: async () => ({ data: { session: null }, error: { message: 'Supabase integration disabled' } }),
        signOut: async () => ({ error: null }),
    },
    from: () => ({
        select: () => ({
            eq: () => ({
                single: async () => ({ data: null, error: null }),
                maybeSingle: async () => ({ data: null, error: null }),
                order: () => ({ data: [], error: null }),
            }),
            order: () => ({ data: [], error: null }),
        }),
        insert: async () => ({ error: { message: 'Supabase integration disabled' } }),
        update: () => ({ eq: async () => ({ error: { message: 'Supabase integration disabled' } }) }),
        delete: () => ({ eq: async () => ({ error: { message: 'Supabase integration disabled' } }) }),
    }),
    channel: () => ({
        on: () => ({ subscribe: () => { } }),
        subscribe: () => { },
        unsubscribe: () => { },
    }),
    storage: {
        from: () => ({
            upload: async () => ({ error: { message: 'Supabase integration disabled' } }),
            getPublicUrl: () => ({ data: { publicUrl: '' } }),
        }),
    },
};

export const supabase = mockSupabase;
