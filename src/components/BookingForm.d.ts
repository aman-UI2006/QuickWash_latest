import React from 'react';

interface Provider {
  id: string;
  name: string;
  serviceType?: string;
  priceSample?: number;
  address?: string;
  location?: string;
}

interface BookingFormProps {
  provider: Provider;
  onClose: () => void;
}

export default function BookingForm(props: BookingFormProps): JSX.Element;