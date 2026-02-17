import { useEffect, useState } from 'react'
import { getAllReviews, moderateReview, deleteReview, getAdminStats, addAITool } from '../services/supabase'
import { CheckCircle, XCircle, Trash2, Plus, Users, MessageSquare, Clock } from 'lucide-react'

const AdminDashboard = () => {
  const [reviews, setReviews] = useState([])
  const [stats, setStats] = useState({ totalReviews: 0, pendingReviews: 0, totalUsers: 0 })
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [showToolForm, setShowToolForm] = useState(false)
  const [newTool, setNewTool] = useState({ name: '', description: '', category: '' })

 useEffect(() => {
  const fetchData = async () => {
    console.log('🔵 DÉBUT fetchData')
    setLoading(true)
    
    try {
      const reviewsRes = await getAllReviews()
      const statsRes = await getAdminStats()
      
      console.log('📦 Reviews reçues:', reviewsRes.data)
      console.log('📦 Stats reçues:', statsRes)
      
      // Set reviews (même si data est null, on met un tableau vide)
      const reviewsArray = reviewsRes.data || []
      console.log('📦 Setting reviews array:', reviewsArray)
      setReviews(reviewsArray)
      
      // Set stats
      setStats(statsRes)
      
      console.log('✅ States mis à jour')
    } catch (error) {
      console.error('❌ Erreur:', error)
      setReviews([])
      setStats({ totalReviews: 0, pendingReviews: 0, totalUsers: 0 })
    } finally {
      setLoading(false)
    }
  }
  
  fetchData()
}, [])

const loadData = async () => {
  // Fonction pour recharger après modération
  try {
    const reviewsRes = await getAllReviews()
    const statsRes = await getAdminStats()
    
    setReviews(reviewsRes.data || [])
    setStats(statsRes)
  } catch (error) {
    console.error('Erreur rechargement:', error)
  }
}

  const handleModerate = async (reviewId, status) => {
    await moderateReview(reviewId, status)
    loadData()
  }

  const handleDelete = async (reviewId) => {
    if (confirm('Supprimer definitivement cet avis ?')) {
      await deleteReview(reviewId)
      loadData()
    }
  }

  const handleAddTool = async (e) => {
    e.preventDefault()
    const { error } = await addAITool(newTool)
    if (!error) {
      setShowToolForm(false)
      setNewTool({ name: '', description: '', category: '' })
      alert('Outil ajoute avec succes !')
    }
  }

  const filteredReviews = reviews.filter(review => {
  if (filter === 'all') return true
  return review.status === filter
})

console.log('🟣 Filter actuel:', filter)
console.log('🟣 Reviews total:', reviews.length)
console.log('🟣 Filtered reviews:', filteredReviews.length, filteredReviews)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Administrateur</h1>
          <p className="text-gray-600">Gestion complete de la plateforme AIRev</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Total avis</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalReviews || 0}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <MessageSquare className="text-blue-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">En attente</p>
                <p className="text-3xl font-bold text-yellow-600 mt-1">{stats.pendingReviews || 0}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-full">
                <Clock className="text-yellow-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Utilisateurs</p>
                <p className="text-3xl font-bold text-green-600 mt-1">{stats.totalUsers || 0}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <Users className="text-green-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Ajouter un outil IA</h2>
            <button
              onClick={() => setShowToolForm(!showToolForm)}
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <Plus size={20} />
              <span>{showToolForm ? 'Annuler' : 'Ajouter'}</span>
            </button>
          </div>

          {showToolForm && (
            <form onSubmit={handleAddTool} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Nom de l outil"
                value={newTool.name}
                onChange={(e) => setNewTool({ ...newTool, name: e.target.value })}
                required
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Description"
                value={newTool.description}
                onChange={(e) => setNewTool({ ...newTool, description: e.target.value })}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Categorie"
                value={newTool.category}
                onChange={(e) => setNewTool({ ...newTool, category: e.target.value })}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="md:col-span-3 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-semibold"
              >
                Creer l outil
              </button>
            </form>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Moderation des avis</h2>
            <div className="flex space-x-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg transition ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Tous ({reviews.length})
              </button>
              <button
                onClick={() => setFilter('pending')}
                className={`px-4 py-2 rounded-lg transition ${filter === 'pending' ? 'bg-yellow-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                En attente ({reviews.filter(r => r.status === 'pending').length})
              </button>
              <button
                onClick={() => setFilter('approved')}
                className={`px-4 py-2 rounded-lg transition ${filter === 'approved' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Approuves ({reviews.filter(r => r.status === 'approved').length})
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredReviews.length === 0 ? (
              <p className="text-center text-gray-500 py-8">Aucun avis dans cette categorie</p>
            ) : (
              filteredReviews.map((review) => (
                <div key={review.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-bold text-lg text-gray-800">{review.tool_name}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          review.status === 'approved' ? 'bg-green-100 text-green-800' :
                          review.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {review.status === 'approved' ? 'Approuve' :
                           review.status === 'pending' ? 'En attente' : 'Rejete'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        Par <strong>{review.profiles?.email || 'Utilisateur inconnu'}</strong> - 
                        Note: <strong>{review.rating}/5</strong>
                      </p>
                      <p className="text-gray-700">{review.comment}</p>
                      <p className="text-xs text-gray-400 mt-2">
                        {new Date(review.created_at).toLocaleString('fr-FR')}
                      </p>
                    </div>
                  </div>

                  <div className="flex space-x-2 pt-3 border-t border-gray-200">
                    {review.status !== 'approved' && (
                      <button
                        onClick={() => handleModerate(review.id, 'approved')}
                        className="flex items-center space-x-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                      >
                        <CheckCircle size={16} />
                        <span>Approuver</span>
                      </button>
                    )}
                    {review.status !== 'rejected' && (
                      <button
                        onClick={() => handleModerate(review.id, 'rejected')}
                        className="flex items-center space-x-1 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
                      >
                        <XCircle size={16} />
                        <span>Rejeter</span>
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(review.id)}
                      className="flex items-center space-x-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                    >
                      <Trash2 size={16} />
                      <span>Supprimer</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard