export function Rating({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <p className="ds-rating" role="img" aria-label={`Rated ${rating} out of 5 from ${reviews} reviews`}>
      {"★".repeat(rating)}{"☆".repeat(5 - rating)}
      <span className="ds-caption-text ml-1">({reviews})</span>
    </p>
  );
}
