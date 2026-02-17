// Configuration du client Supabase
import { createClient } from '@supabase/supabase-js'

// Récupération des variables d'environnement
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Vérification que les clés sont bien présentes
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

// Création du client Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// FONCTIONS UTILITAIRES POUR L'AUTHENTIFICATION

// Inscription d'un nouvel utilisateur
export const signUp = async (email, password) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })
  return { data, error }
}

// Connexion d'un utilisateur
export const signIn = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  return { data, error }
}

// Déconnexion
export const signOut = async () => {
  const { error } = await supabase.auth.signOut()
  return { error }
}

// Récupérer l'utilisateur connecté
export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

// Récupérer le profil de l'utilisateur (avec son rôle)
export const getUserProfile = async (userId) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()
  
  return { data, error }
}

// FONCTIONS POUR LES AVIS

export const getApprovedReviews = async () => {
  console.log('🔵 getApprovedReviews appelé')
  
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('status', 'approved')
    .order('created_at', { ascending: false })
  
  console.log('🟢 getApprovedReviews résultat:', { data, error })
  console.log('🟢 Nombre avis:', data?.length || 0)
  
  return { data, error }
}

// Créer un nouvel avis
export const createReview = async (reviewData) => {
  const { data, error } = await supabase
    .from('reviews')
    .insert([reviewData])
    .select()
  
  return { data, error }
}

// Récupérer les avis d'un utilisateur
export const getUserReviews = async (userId) => {
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  
  return { data, error }
}

// Mettre à jour un avis
export const updateReview = async (reviewId, updates) => {
  const { data, error } = await supabase
    .from('reviews')
    .update(updates)
    .eq('id', reviewId)
    .select()
  
  return { data, error }
}

// Supprimer un avis
export const deleteReview = async (reviewId) => {
  const { error } = await supabase
    .from('reviews')
    .delete()
    .eq('id', reviewId)
  
  return { error }
}

// FONCTIONS ADMIN

// Récupérer tous les avis (pour l'admin)
// Récupérer tous les avis (pour l'admin)
export const getAllReviews = async () => {
  console.log('🔵 getAllReviews appelé')
  
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .order('created_at', { ascending: false })
  
  console.log('🟢 getAllReviews résultat:', { data, error })
  
  return { data, error }
}

// Modérer un avis (approuver/rejeter)
export const moderateReview = async (reviewId, status) => {
  const { data, error } = await supabase
    .from('reviews')
    .update({ status })
    .eq('id', reviewId)
    .select()
  
  return { data, error }
}

// Récupérer tous les outils IA
export const getAITools = async () => {
  const { data, error } = await supabase
    .from('ai_tools')
    .select('*')
    .order('name', { ascending: true })
  
  return { data, error }
}

// Ajouter un nouvel outil (admin)
export const addAITool = async (toolData) => {
  const { data, error } = await supabase
    .from('ai_tools')
    .insert([toolData])
    .select()
  
  return { data, error }
}

// Statistiques pour le dashboard admin
// Statistiques pour le dashboard admin
export const getAdminStats = async () => {
  try {
    // Nombre total d'avis
    const { count: totalReviews } = await supabase
      .from('reviews')
      .select('*', { count: 'exact', head: true })
    
    // Nombre d'avis en attente
    const { count: pendingReviews } = await supabase
      .from('reviews')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'pending')
    
    // Nombre d'utilisateurs
    const { count: totalUsers } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true })
    
    return {
      totalReviews: totalReviews || 0,
      pendingReviews: pendingReviews || 0,
      totalUsers: totalUsers || 0
    }
  } catch (error) {
    console.error('Erreur getAdminStats:', error)
    return {
      totalReviews: 0,
      pendingReviews: 0,
      totalUsers: 0
    }
  }
}