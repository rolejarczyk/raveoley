import React from 'react';
import { EmberBackdrop } from '../components/EmberBackdrop';
import { SquadUpForm } from '../components/SquadUpForm';

export function ContactPage() {
  return (
    <div className="contact-page-wrap">
      <EmberBackdrop />
      <div className="contact-page-inner">
        <SquadUpForm />
      </div>
    </div>
  );
}
