"use client";

import React, { useRef, useState } from 'react';
import { Banner, Process } from '@/app/components/nin-registration';
import RegistrationForm from '@/app/components/nin-registration/registration-form';
import FAQ from '@/app/components/nin-registration/faq';
import ActionSection from '@/app/components/nin-registration/action-section';

const NINRegistrationClient = () => {
  const [showForm, setShowForm] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const handleShowForm = () => {
    setShowForm(true);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <main className="min-h-screen">
      <Banner onRegisterClick={handleShowForm} />
      <Process />
      <ActionSection onRegisterClick={handleShowForm} />
      <div ref={formRef}>{showForm && <RegistrationForm />}</div>
      <FAQ />
    </main>
  );
};

export default NINRegistrationClient; 