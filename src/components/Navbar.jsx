// Barre de navigation - Affiche les liens et le statut de connexion
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { LogOut, Shield, User } from 'lucide-react'

const Navbar = () => {
  const { user, profile, isAdmin, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo et titre */}
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition">
            <div className="bg-white text-blue-600 rounded-lg p-2 font-bold text-xl">
              AI
            </div>
            <span className="text-2xl font-bold">AIRev</span>
          </Link>

          {/* Menu de navigation */}
          <div className="flex items-center space-x-6">
            <Link 
              to="/" 
              className="hover:text-blue-200 transition font-medium"
            >
              Accueil
            </Link>

            {user ? (
              <>
                {/* Dashboard utilisateur */}
                <Link 
                  to="/dashboard" 
                  className="flex items-center space-x-1 hover:text-blue-200 transition font-medium"
                >
                  <User size={18} />
                  <span>Mes avis</span>
                </Link>

                {/* Dashboard admin (visible uniquement pour les admins) */}
                {isAdmin && (
                  <Link 
                    to="/admin" 
                    className="flex items-center space-x-1 bg-yellow-500 hover:bg-yellow-600 px-3 py-2 rounded-lg transition font-medium"
                  >
                    <Shield size={18} />
                    <span>Admin</span>
                  </Link>
                )}

                {/* Bouton de déconnexion */}
                <button
                  onClick={handleSignOut}
                  className="flex items-center space-x-1 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition font-medium"
                >
                  <LogOut size={18} />
                  <span>Déconnexion</span>
                </button>

                {/* Email de l'utilisateur */}
                <span className="text-sm opacity-90">
                  {profile?.email || user.email}
                </span>
              </>
            ) : (
              /* Bouton de connexion pour les visiteurs */
              <Link 
                to="/login" 
                className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-2 rounded-lg transition font-medium"
              >
                Connexion
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar