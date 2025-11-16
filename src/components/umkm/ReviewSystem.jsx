import React, { useState, useEffect } from 'react';
import { Star, ThumbsUp, MessageCircle, User, Calendar } from 'lucide-react';

export const useReviews = (umkmId) => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    loadReviews();
  }, [umkmId]);

  const loadReviews = () => {
    try {
      const allReviews = localStorage.getItem('umkm_reviews');
      if (allReviews) {
        const parsed = JSON.parse(allReviews);
        const umkmReviews = parsed.filter(r => r.umkmId === umkmId);
        setReviews(umkmReviews);
      }
    } catch (error) {
      console.error('Error loading reviews:', error);
    }
  };

  const addReview = (reviewData) => {
    try {
      const allReviews = localStorage.getItem('umkm_reviews');
      const existing = allReviews ? JSON.parse(allReviews) : [];
      
      const newReview = {
        id: Date.now(),
        umkmId,
        ...reviewData,
        date: new Date().toISOString(),
        likes: 0
      };
      
      const updated = [newReview, ...existing];
      localStorage.setItem('umkm_reviews', JSON.stringify(updated));
      setReviews([newReview, ...reviews]);
      
      return newReview;
    } catch (error) {
      console.error('Error adding review:', error);
      return null;
    }
  };

  const likeReview = (reviewId) => {
    try {
      const allReviews = localStorage.getItem('umkm_reviews');
      if (!allReviews) return;
      
      const parsed = JSON.parse(allReviews);
      const updated = parsed.map(r => 
        r.id === reviewId ? { ...r, likes: (r.likes || 0) + 1 } : r
      );
      
      localStorage.setItem('umkm_reviews', JSON.stringify(updated));
      loadReviews();
    } catch (error) {
      console.error('Error liking review:', error);
    }
  };

  const getAverageRating = () => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  };

  const getRatingDistribution = () => {
    const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(r => {
      dist[r.rating] = (dist[r.rating] || 0) + 1;
    });
    return dist;
  };

  return {
    reviews,
    addReview,
    likeReview,
    getAverageRating,
    getRatingDistribution
  };
};

const StarRating = ({ rating, onRatingChange, interactive = false, size = 24 }) => {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => interactive && onRatingChange(star)}
          onMouseEnter={() => interactive && setHover(star)}
          onMouseLeave={() => interactive && setHover(0)}
          className={`transition-all ${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'}`}
          disabled={!interactive}
        >
          <Star
            size={size}
            className={`${
              star <= (hover || rating)
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            } transition-colors`}
          />
        </button>
      ))}
    </div>
  );
};

export const ReviewForm = ({ umkmId, onReviewAdded }) => {
  const { addReview } = useReviews(umkmId);
  const [rating, setRating] = useState(0);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (rating === 0) {
      alert('Pilih rating bintang terlebih dahulu!');
      return;
    }
    
    if (!comment.trim()) {
      alert('Tulis review kamu!');
      return;
    }
    
    setIsSubmitting(true);
    
    const review = addReview({
      rating,
      name: name.trim() || 'Anonim',
      comment: comment.trim()
    });
    
    if (review) {
      setRating(0);
      setName('');
      setComment('');
      onReviewAdded && onReviewAdded(review);
    }
    
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <MessageCircle size={24} className="text-blue-500" />
        Tulis Review Kamu
      </h3>
      
      {/* Rating Input */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Berikan Rating
        </label>
        <StarRating 
          rating={rating} 
          onRatingChange={setRating} 
          interactive={true}
          size={32}
        />
      </div>
      
      {/* Name Input */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Nama (Opsional)
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama kamu..."
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
          maxLength={50}
        />
      </div>
      
      {/* Comment Input */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Review
        </label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Ceritakan pengalaman kamu..."
          rows={4}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors resize-none"
          maxLength={500}
        />
        <div className="text-right text-xs text-gray-400 mt-1">
          {comment.length}/500
        </div>
      </div>
      
      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Mengirim...' : '🚀 Kirim Review'}
      </button>
    </form>
  );
};

// ===== REVIEW CARD =====
const ReviewCard = ({ review, onLike }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Hari ini';
    if (diffDays === 1) return 'Kemarin';
    if (diffDays < 7) return `${diffDays} hari lalu`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu lalu`;
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="bg-gray-50 rounded-xl p-5 hover:bg-gray-100 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
            <User size={20} className="text-white" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900">{review.name}</h4>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Calendar size={14} />
              {formatDate(review.date)}
            </div>
          </div>
        </div>
        
        <StarRating rating={review.rating} size={18} />
      </div>
      
      <p className="text-gray-700 mb-3 leading-relaxed">
        {review.comment}
      </p>
      
      <button
        onClick={() => onLike(review.id)}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-500 transition-colors"
      >
        <ThumbsUp size={16} />
        <span className="font-semibold">{review.likes || 0}</span>
        <span>Membantu</span>
      </button>
    </div>
  );
};

// ===== REVIEW SECTION =====
export const ReviewSection = ({ umkmId, umkmName }) => {
  const { reviews, likeReview, getAverageRating, getRatingDistribution } = useReviews(umkmId);
  const [showForm, setShowForm] = useState(false);
  
  const avgRating = getAverageRating();
  const distribution = getRatingDistribution();

  return (
    <section className="mt-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
            Rating & Review
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Star size={24} className="fill-yellow-400 text-yellow-400" />
              <span className="text-3xl font-bold text-gray-900">
                {avgRating}
              </span>
              <span className="text-gray-500">dari 5</span>
            </div>
            <span className="text-gray-400">•</span>
            <span className="text-gray-600">
              {reviews.length} ulasan
            </span>
          </div>
        </div>
        
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full font-bold hover:shadow-lg transition-all"
        >
          {showForm ? 'Tutup' : '✍️ Tulis Review'}
        </button>
      </div>

      {/* Rating Distribution */}
      {reviews.length > 0 && (
        <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
          <h3 className="font-bold text-gray-900 mb-4">Distribusi Rating</h3>
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map(star => {
              const count = distribution[star];
              const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
              
              return (
                <div key={star} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-16">
                    <span className="text-sm font-semibold text-gray-700">{star}</span>
                    <Star size={14} className="fill-yellow-400 text-yellow-400" />
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-yellow-400 h-full rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-right">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Review Form */}
      {showForm && (
        <div className="mb-8">
          <ReviewForm 
            umkmId={umkmId} 
            onReviewAdded={() => setShowForm(false)}
          />
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.length > 0 ? (
          reviews.map(review => (
            <ReviewCard 
              key={review.id} 
              review={review}
              onLike={likeReview}
            />
          ))
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <MessageCircle size={60} className="mx-auto mb-4 text-gray-300" />
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              Belum Ada Review
            </h3>
            <p className="text-gray-500 mb-4">
              Jadilah yang pertama memberikan review untuk {umkmName}!
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full font-bold hover:shadow-lg transition-all"
            >
              Tulis Review Pertama
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ReviewSection;