import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  bgColor: string;
  link: string;
  image: string;
}

export default function ServiceCard({ title, description, icon: Icon, bgColor, link, image }: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -10 }}
      whileTap={{ scale: 0.95 }}
      className="relative overflow-hidden rounded-2xl shadow-xl cursor-pointer h-96"
    >
      <Link to={link}>
        <div className="absolute inset-0">
          <img src={image} alt={title} className="w-full h-full object-cover" />
          <div className={`absolute inset-0 ${bgColor} opacity-80`}></div>
        </div>

        <div className="relative z-10 p-8 h-full flex flex-col justify-between text-white">
          <div className={`${bgColor} bg-opacity-50 backdrop-blur-sm w-16 h-16 rounded-2xl flex items-center justify-center`}>
            <Icon className="h-8 w-8" />
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-3">{title}</h3>
            <p className="text-lg opacity-90">{description}</p>

            <motion.button
              whileHover={{ x: 5 }}
              className="mt-6 bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold flex items-center space-x-2"
            >
              <span>Book Now</span>
              <span>→</span>
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
