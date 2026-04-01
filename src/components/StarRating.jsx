import './StarRating.css'

export default function StarRating({ rating, reviews, size = 'sm' }) {
  const stars = Array.from({ length: 5 }, (_, i) => {
    if (i < Math.floor(rating)) return 'full'
    if (i < rating) return 'half'
    return 'empty'
  })

  return (
    <div className={`star-rating size-${size}`}>
      <div className="stars">
        {stars.map((type, i) => (
          <span key={i} className={`star star-${type}`}>
            {type === 'full' ? '★' : type === 'half' ? '⯨' : '☆'}
          </span>
        ))}
      </div>
      {reviews !== undefined && (
        <span className="review-count">({reviews})</span>
      )}
    </div>
  )
}
