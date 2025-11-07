import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import toast from 'react-hot-toast';

interface RatingProps {
  bookingId: string;
}

export default function Rating({ bookingId: _bookingId }: RatingProps) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  const handleRating = (value: number) => {
    setRating(value);
    toast.success(`Thank you for rating us ${value} stars!`);
  };

  return (
    <div className="flex items-center space-x-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <motion.button
          key={star}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => handleRating(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          className="focus:outline-none"
        >
          <Star
            className={`h-6 w-6 transition-colors ${
              star <= (hover || rating)
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        </motion.button>
      ))}
    </div>
  );
}
