import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getUserReviews, createReview, updateReview, deleteReview, getAITools } from '../services/supabase'
import ReviewCard from '../components/ReviewCard'
import { Plus, X } from 'lucide-react'

const Dashboard = () => {
  const { user } = useAuth()
  const [reviews, setReviews] = useState([])
  const [tools, setTools] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    tool_name: '',
    rating: 5,
    comment: ''
  })

  useEffect(() => {
    loadData()
  }, [user])

  const loadData = async () => {
    setLoading(true)
    const [reviewsRes, toolsRes] = await Promise.all([
      getUserReviews(user.id),
      getAITools()
    ])
    
    if (!reviewsRes.error && reviewsRes.data) {
      setReviews(reviewsRes.data)
    }
    
    if (!toolsRes.error && toolsRes.data) {
      setTools(toolsRes.data)
    }
    
    setLoading(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const { error } = await createReview({
      ...formData,
      user_id: user.id
    })
    
    if (!error) {
      setShowForm(false)
      setFormData({ tool_name: '', rating: 5, comment: '' })
      loadData()
    }
  }

  const handleUpdate = async (id, updates) => {
    await updateReview(id, updates)
    loadData()
  }

  const handleDelete = async (id) => {
    if (confirm('Voulez-vous vraiment supprimer cet avis ?')) {
      await deleteReview(id)
      loadData()
    }
  }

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
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mes avis</h1>
            <p className="text-gray-600 mt-2">Gerez vos avis sur les outils IA</p>
          </div>
          
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            {showForm ? <X size={20} /> : <Plus size={20} />}
            <span>{showForm ? 'Annuler' : 'Nouvel avis'}</span>
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Ajouter un avis</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Outil IA
                </label>
                <select
                  value={formData.tool_name}
                  onChange={(e) => setFormData({ ...formData, tool_name: e.target.value })}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Selectionnez un outil</option>
                  {tools.map((tool) => (
                    <option key={tool.id} value={tool.name}>{tool.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Note sur 5
                </label>
                <select
                  value={formData.rating}
                  onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {[1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num}>{num} etoile{num > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Commentaire
                </label>
                <textarea
                  value={formData.comment}
                  onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  required
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Partagez votre experience..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold"
              >
                Publier l avis
              </button>
            </form>
          </div>
        )}

        {reviews.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-600 text-lg">Vous n avez pas encore publie d avis</p>
            <p className="text-gray-500 mt-2">Cliquez sur "Nouvel avis" pour commencer</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                showActions={true}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard