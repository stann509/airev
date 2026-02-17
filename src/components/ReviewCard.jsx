// Carte d'affichage d'un avis - Utilisé sur la page d'accueil et le dashboard
import { Star, Trash2, Edit, Check, X } from 'lucide-react'
import { useState } from 'react'

const ReviewCard = ({ review, onDelete, onUpdate, showActions = false, isAdmin = false }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editedRating, setEditedRating] = useState(review.rating)
  const [editedComment, setEditedComment] = useState(review.comment)

  // Fonction pour afficher les étoiles
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        size={20}
        className={index < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
      />
    ))
  }

  // Sauvegarde les modifications
  const handleSave = async () => {
    await onUpdate(review.id, {
      rating: editedRating,
      comment: editedComment,
      updated_at: new Date().toISOString()
    })
    setIsEditing(false)
  }

  // Annule les modifications
  const handleCancel = () => {
    setEditedRating(review.rating)
    setEditedComment(review.comment)
    setIsEditing(false)
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      {/* En-tête avec nom de l'outil */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{review.tool_name}</h3>
          {review.profiles?.email && (
            <p className="text-sm text-gray-500">Par {review.profiles.email}</p>
          )}
        </div>
        
        {/* Badge de statut (visible pour l'admin) */}
        {isAdmin && (
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            review.status === 'approved' ? 'bg-green-100 text-green-800' :
            review.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {review.status === 'approved' ? 'Approuvé' :
             review.status === 'pending' ? 'En attente' : 'Rejeté'}
          </span>
        )}
      </div>

      {/* Note en étoiles */}
      {!isEditing ? (
        <div className="flex items-center space-x-1 mb-3">
          {renderStars(review.rating)}
          <span className="ml-2 text-gray-600 font-medium">
            {review.rating}/5
          </span>
        </div>
      ) : (
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Note sur 5
          </label>
          <select
            value={editedRating}
            onChange={(e) => setEditedRating(Number(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {[1, 2, 3, 4, 5].map(num => (
              <option key={num} value={num}>{num} étoile{num > 1 ? 's' : ''}</option>
            ))}
          </select>
        </div>
      )}

      {/* Commentaire */}
      {!isEditing ? (
        <p className="text-gray-700 mb-4">{review.comment}</p>
      ) : (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Commentaire
          </label>
          <textarea
            value={editedComment}
            onChange={(e) => setEditedComment(e.target.value)}
            rows="4"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      )}

      {/* Date de création */}
      <p className="text-xs text-gray-400 mb-4">
        {new Date(review.created_at).toLocaleDateString('fr-FR', {
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        })}
      </p>

      {/* Actions (modifier/supprimer) - visible uniquement pour l'utilisateur propriétaire */}
      {showActions && !isEditing && (
        <div className="flex space-x-2 pt-4 border-t border-gray-200">
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center space-x-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            <Edit size={16} />
            <span>Modifier</span>
          </button>
          <button
            onClick={() => onDelete(review.id)}
            className="flex items-center space-x-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            <Trash2 size={16} />
            <span>Supprimer</span>
          </button>
        </div>
      )}

      {/* Boutons de sauvegarde/annulation en mode édition */}
      {isEditing && (
        <div className="flex space-x-2 pt-4 border-t border-gray-200">
          <button
            onClick={handleSave}
            className="flex items-center space-x-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
          >
            <Check size={16} />
            <span>Sauvegarder</span>
          </button>
          <button
            onClick={handleCancel}
            className="flex items-center space-x-1 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
          >
            <X size={16} />
            <span>Annuler</span>
          </button>
        </div>
      )}
    </div>
  )
}

export default ReviewCard