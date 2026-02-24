'use client';

import React, { useState } from 'react';
import 'remixicon/fonts/remixicon.css';

const states = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River',
  'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano',
  'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun',
  'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
];
const genders = ['Male', 'Female', 'Other'];
const timeSlots = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'
];
const centers = [
  'Johannesburg', 'Pretoria', 'Cape Town', 'Durban', 'Port Elizabeth', 'Bloemfontein'
];

const RegistrationForm: React.FC = () => {
  const [form, setForm] = useState({
    fullName: '',
    dob: '',
    gender: '',
    state: '',
    lga: '',
    idNumber: '',
    saPhone: '',
    email: '',
    address: '',
    appointmentDate: '',
    timeSlot: '',
    center: '',
    curnanceAccount: '',
    hasWallet: false,
    agreeTerms: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    let fieldValue: string | boolean = value;
    if (type === 'checkbox' && e.target instanceof HTMLInputElement) {
      fieldValue = e.target.checked;
    }
    setForm((prev) => ({
      ...prev,
      [name]: fieldValue,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add validation and submission logic here
    setSubmitted(true);
  };

  // Helper for input group
  const InputGroup = ({
    icon, children
  }: { icon: string; children: React.ReactNode }) => (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <i className={`${icon} text-2xl text-gray-600`} />
      </div>
      <div className="absolute inset-y-2 left-12 w-px bg-gray-300" />
      {children}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 w-full bg-white rounded-2xl p-8 mt-8 mb-12">
      <h2 className="text-3xl md:text-4xl font-extrabold text-black mb-4 mt-10">NIN Appointment Booking</h2>
      <p className="text-base md:text-lg text-gray-700 mb-8 max-w-2xl">Book your official National Identity Number (NIN) appointment in South Africa. Fill out the form below to schedule your registration at a convenient time and location.</p>
      <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6" onSubmit={handleSubmit}>
        {/* Full Name */}
        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">Full Name</label>
          <InputGroup icon="ri-user-line">
            <input type="text" name="fullName" value={form.fullName} onChange={handleChange} required placeholder="As in Nigerian passport or ID" className="pl-16 w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:ring-1 focus:border-blue-700 transition-shadow duration-300 text-lg font-medium bg-white" />
          </InputGroup>
        </div>
        {/* Date of Birth */}
        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">Date of Birth</label>
          <InputGroup icon="ri-calendar-line">
            <input type="date" name="dob" value={form.dob} onChange={handleChange} required className="pl-16 w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:ring-1 focus:border-blue-700 transition-shadow duration-300 text-lg font-medium bg-white" />
          </InputGroup>
        </div>
        {/* Gender */}
        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">Gender</label>
          <InputGroup icon="ri-user-smile-line">
            <select name="gender" value={form.gender} onChange={handleChange} required className="pl-16 w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:ring-1 focus:border-blue-700 transition-shadow duration-300 text-lg font-medium bg-white">
              <option value="">Select</option>
              {genders.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </InputGroup>
        </div>
        {/* State of Origin */}
        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">Nigerian State of Origin</label>
          <InputGroup icon="ri-map-pin-line">
            <select name="state" value={form.state} onChange={handleChange} required className="pl-16 w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:ring-1 focus:border-blue-700 transition-shadow duration-300 text-lg font-medium bg-white">
              <option value="">Select</option>
              {states.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </InputGroup>
        </div>
        {/* LGA */}
        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">LGA (Local Government Area)</label>
          <InputGroup icon="ri-building-2-line">
            <input type="text" name="lga" value={form.lga} onChange={handleChange} required placeholder="Your LGA" className="pl-16 w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:ring-1 focus:border-blue-700 transition-shadow duration-300 text-lg font-medium bg-white" />
          </InputGroup>
        </div>
        {/* Nigerian ID Number */}
        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">Valid Nigerian Identification Number (if any)</label>
          <InputGroup icon="ri-id-card-line">
            <input type="text" name="idNumber" value={form.idNumber} onChange={handleChange} placeholder="BVN, Passport, etc." className="pl-16 w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:ring-1 focus:border-blue-700 transition-shadow duration-300 text-lg font-medium bg-white" />
          </InputGroup>
        </div>
        {/* South African Phone */}
        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">South African Phone Number</label>
          <InputGroup icon="ri-phone-line">
            <input type="tel" name="saPhone" value={form.saPhone} onChange={handleChange} required placeholder="e.g. +27..." className="pl-16 w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:ring-1 focus:border-blue-700 transition-shadow duration-300 text-lg font-medium bg-white" />
          </InputGroup>
        </div>
        {/* Email */}
        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">Email Address</label>
          <InputGroup icon="ri-mail-line">
            <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@email.com" className="pl-16 w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:ring-1 focus:border-blue-700 transition-shadow duration-300 text-lg font-medium bg-white" />
          </InputGroup>
        </div>
        {/* Address */}
        <div className="md:col-span-2">
          <label className="block text-base font-semibold text-gray-700 mb-1">Residential Address in South Africa</label>
          <InputGroup icon="ri-home-4-line">
            <input type="text" name="address" value={form.address} onChange={handleChange} required placeholder="Your address in South Africa" className="pl-16 w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:ring-1 focus:border-blue-700 transition-shadow duration-300 text-lg font-medium bg-white" />
          </InputGroup>
        </div>
        {/* Appointment Date */}
        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">Preferred Appointment Date</label>
          <InputGroup icon="ri-calendar-check-line">
            <input type="date" name="appointmentDate" value={form.appointmentDate} onChange={handleChange} required className="pl-16 w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:ring-1 focus:border-blue-700 transition-shadow duration-300 text-lg font-medium bg-white" />
          </InputGroup>
        </div>
        {/* Time Slot */}
        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">Preferred Time Slot</label>
          <InputGroup icon="ri-time-line">
            <select name="timeSlot" value={form.timeSlot} onChange={handleChange} required className="pl-16 w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:ring-1 focus:border-blue-700 transition-shadow duration-300 text-lg font-medium bg-white">
              <option value="">Select</option>
              {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </InputGroup>
        </div>
        {/* Center */}
        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">Nearest NIN Registration Center</label>
          <InputGroup icon="ri-map-pin-user-line">
            <select name="center" value={form.center} onChange={handleChange} required className="pl-16 w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:ring-1 focus:border-blue-700 transition-shadow duration-300 text-lg font-medium bg-white">
              <option value="">Select</option>
              {centers.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </InputGroup>
        </div>
        {/* Curnance Account */}
        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">Curnance Account Email / Username</label>
          <InputGroup icon="ri-user-search-line">
            <input type="text" name="curnanceAccount" value={form.curnanceAccount} onChange={handleChange} required placeholder="To verify booking fee payment" className="pl-16 w-full px-4 py-3 border border-gray-300 rounded-none focus:outline-none focus:ring-1 focus:border-blue-700 transition-shadow duration-300 text-lg font-medium bg-white" />
          </InputGroup>
        </div>
        {/* Checkboxes */}
        <div className="md:col-span-2 flex flex-col gap-4 mt-4">
          <label className="inline-flex items-center">
            <input type="checkbox" name="hasWallet" checked={form.hasWallet} onChange={handleChange} required className="checkbox checkbox-primary mr-2" />
            <span className="text-sm text-gray-700">I confirm I have a Curnance wallet with at least ZAR 100</span>
          </label>
          <label className="inline-flex items-center">
            <input type="checkbox" name="agreeTerms" checked={form.agreeTerms} onChange={handleChange} required className="checkbox checkbox-primary mr-2" />
            <span className="text-sm text-gray-700">I agree to the <a href="/page/terms-of-service" className="underline text-blue-700" target="_blank" rel="noopener noreferrer">Terms and Conditions</a></span>
          </label>
        </div>
        <button type="submit" className="md:col-span-2 w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-lg shadow-lg transition-colors text-lg mt-4">Book Appointment</button>
        {submitted && (
          <div className="md:col-span-2 mt-4 text-green-600 font-semibold text-center">Your appointment request has been submitted!</div>
        )}
      </form>
    </div>
  );
};

export default RegistrationForm; 