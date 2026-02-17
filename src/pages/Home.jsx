import { useEffect, useState } from 'react'
import { getApprovedReviews } from '../services/supabase'
import ReviewCard from '../components/ReviewCard'
import { MessageSquare } from 'lucide-react'

const Home = () => {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadReviews()
  }, [])

  const loadReviews = async () => {
    setLoading(true)
    const { data, error } = await getApprovedReviews()
    if (!error && data) {
      setReviews(data)
    }
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des avis...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Avis sur les outils IA
          </h1>
          <p className="text-xl text-gray-600">
            Decouvrez les retours de la communaute sur les meilleurs outils IA
          </p>
        </div>

        {reviews.length === 0 ? (
          <div className="text-center py-12">
            <MessageSquare size={64} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Aucun avis pour le moment
            </h3>
            <p className="text-gray-500">
              Soyez le premier a partager votre experience !
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Home