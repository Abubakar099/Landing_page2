'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

function getAuthErrorMessage(error: unknown) {
  if (error && typeof error === 'object') {
    const message = 'message' in error ? error.message : undefined
    const cause = 'cause' in error ? error.cause : undefined

    if (typeof message === 'string' && message.length > 0) {
      if (message.toLowerCase() === 'fetch failed') {
        if (cause && typeof cause === 'object' && 'code' in cause && cause.code === 'ENOTFOUND') {
          return 'Unable to reach Supabase. Check NEXT_PUBLIC_SUPABASE_URL and confirm your project is active.'
        }

        return 'Unable to connect to Supabase. Check your internet connection and Supabase project settings.'
      }

      return message
    }
  }

  return 'Authentication failed. Please try again.'
}

export async function login(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
    
  }

  let errorMessage: string | null = null

  try {
    const { error } = await supabase.auth.signInWithPassword(data)

    if (error) {
      errorMessage = error.message
    }
  } catch (error) {
    errorMessage = getAuthErrorMessage(error)
  }

  if (errorMessage) {
    redirect(`/?authError=${encodeURIComponent(errorMessage)}`)
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()
  const fullName = (formData.get('name') as string | null)?.trim() ?? ''
  const [firstName = '', ...lastNameParts] = fullName.split(/\s+/).filter(Boolean)
  const lastName = lastNameParts.join(' ')

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
    options: {
      data: {
        first_name: firstName,
        full_name: fullName,
        display_name: fullName,
        last_name: lastName,
      },
    },
  }

  let errorMessage: string | null = null

  try {
    const { error } = await supabase.auth.signUp(data)

    if (error) {
      errorMessage = error.message
    }
  } catch (error) {
    errorMessage = getAuthErrorMessage(error)
  }

  if (errorMessage) {
    redirect(`/?authError=${encodeURIComponent(errorMessage)}`)
  }

  revalidatePath('/', 'layout')
  redirect('/?authSuccess=Check%20your%20email%20for%20confirmation')
}
