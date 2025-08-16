"use server"

import { redirect } from "next/navigation"
import { createSessionCookie, deleteSessionCookie } from "./auth"
import type { Session } from "./types"
import { v4 as uuidv4 } from "uuid"

// This is a placeholder for a real authentication system
// In a real application, you would use a proper authentication library
// and database to store and retrieve user data

// Simulated user database
const users = new Map<string, { id: string; email: string; password: string }>()

export async function register(email: string, password: string) {
  // Check if user already exists
  if (users.has(email)) {
    throw new Error("Un utilisateur avec cet email existe déjà")
  }

  // In a real app, you would hash the password
  const userId = uuidv4()
  users.set(email, { id: userId, email, password })

  // Create session
  const expiresAt = new Date()
  expiresAt.setDate(expiresAt.getDate() + 7) // 7 days from now

  const session: Session = {
    user: {
      id: userId,
      email,
    },
    expiresAt,
  }

  await createSessionCookie(session)

  return { success: true }
}

export async function login(email: string, password: string) {
  // Check if user exists
  const user = users.get(email)

  if (!user || user.password !== password) {
    throw new Error("Email ou mot de passe incorrect")
  }

  // Create session
  const expiresAt = new Date()
  expiresAt.setDate(expiresAt.getDate() + 7) // 7 days from now

  const session: Session = {
    user: {
      id: user.id,
      email: user.email,
    },
    expiresAt,
  }

  await createSessionCookie(session)

  return { success: true }
}

export async function logout() {
  await deleteSessionCookie()
  redirect("/login")
}

export async function resetPassword(email: string) {
  // In a real app, you would send an email with a reset link
  // For this example, we'll just check if the user exists

  if (!users.has(email)) {
    // We don't want to reveal if the email exists or not for security reasons
    // So we'll just return success regardless
    return { success: true }
  }

  // In a real app, you would generate a token, store it, and send an email

  return { success: true }
}
