'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
    //google login
    console.log('google login')

    const supabase = await createClient()
    const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: 'http://localhost:3000//auth/callback',
        },
      })
      
      if (data.url) {
        redirect(data.url) // use the redirect API for your server framework
      }
}
