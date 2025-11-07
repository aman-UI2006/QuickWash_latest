import React from 'react';

interface Booking {
  id: string;
  customerName: string;
  customerPhone?: string;
  serviceName: string;
  scheduledAt: string;
  address: string;
  status: 'pending' | 'confirmed' | 'completed';
  price: number;
  notes?: string;
}

interface BookingDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
  onUpdateStatus: (id: string, status: string) => void;
}

export default function BookingDetailsModal(props: BookingDetailsModalProps): JSX.Element;