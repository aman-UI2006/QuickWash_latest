import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface AnimatedButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  icon?: LucideIcon;
  variant?: 'primary' | 'secondary' | 'success';
  type?: 'button' | 'submit';
  className?: string;
}

export default function AnimatedButton({
  children,
  onClick,
  icon: Icon,
  variant = 'primary',
  type = 'button',
  className = '',
}: AnimatedButtonProps) {
  const variants = {
    primary: 'bg-gradient-to-r from-blue-600 to-cyan-500',
    secondary: 'bg-gradient-to-r from-green-500 to-teal-500',
    success: 'bg-gradient-to-r from-yellow-400 to-orange-500',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      type={type}
      className={`${variants[variant]} text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center space-x-2 ${className}`}
    >
      {Icon && <Icon className="h-5 w-5" />}
      <span>{children}</span>
    </motion.button>
  );
}
