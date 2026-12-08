
import { Star, ExternalLink, MessageSquare } from "lucide-react";
import "./GoogleReviews.css";

const REVIEW_URL =
  "https://g.page/r/CZeCKSCvjz2fEAE/review";

const BUSINESS_URL =
  "https://share.google/cQR53y2l6pJ6Vs9Bd";

export default function GoogleReviews() {
  return (
    <section className="google-reviews">
      <div className="google-reviews-container">

        <span className="google-reviews-eyebrow">
          CUSTOMER FEEDBACK
        </span>

        <h2>Review Us on Google</h2>

        <p className="google-reviews-description">
          Have you used Radebe Gutter Solution?
          We would love to hear about your experience.
          Your feedback helps other homeowners
          choose quality guttering services.
        </p>

        <div className="google-reviews-stars"
             aria-hidden="true">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={27}
              fill="currentColor"
            />
          ))}
        </div>

        <p className="google-reviews-note">
          Share your experience with us.
        </p>

        <div className="google-reviews-actions">

          <a
            href={REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="google-review-button primary"
          >
            <MessageSquare size={19} />
            Write a Google Review
          </a>

          <a
            href={BUSINESS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="google-review-button secondary"
          >
            <ExternalLink size={19} />
            View Our Google Profile
          </a>

        </div>

      </div>
    </section>
  );
}
