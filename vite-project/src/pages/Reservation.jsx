import { useState } from 'react';

function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    dateTime: '',
    guests: '1',
    tableId: ''
  });

  const [tables, setTables] = useState(() => {
    const savedTables = JSON.parse(localStorage.getItem('tables') || '[]');
    if (savedTables.length > 0) {
      return savedTables;
    }
    const defaultTables = [
      { id: 1, number: 1, capacity: 2, isAvailable: true, pricingTier: 'Low' },
      { id: 2, number: 2, capacity: 4, isAvailable: true, pricingTier: 'Medium' },
      { id: 3, number: 3, capacity: 6, isAvailable: true, pricingTier: 'High' },
      { id: 4, number: 4, capacity: 2, isAvailable: true, pricingTier: 'Low' },
      { id: 5, number: 5, capacity: 4, isAvailable: true, pricingTier: 'Medium' },
      { id: 6, number: 6, capacity: 8, isAvailable: true, pricingTier: 'High' },
      { id: 7, number: 7, capacity: 2, isAvailable: true, pricingTier: 'Low' },
      { id: 8, number: 8, capacity: 4, isAvailable: true, pricingTier: 'Medium' }
    ];
    localStorage.setItem('tables', JSON.stringify(defaultTables));
    return defaultTables;
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Create reservation record
    const reservation = {
      id: Date.now(),
      ...formData,
      tableNumber: tables.find(t => t.id === parseInt(formData.tableId))?.number,
      status: 'pending',
      bookedAt: new Date().toISOString()
    };

    // Save reservation to localStorage
    const existingReservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    const updatedReservations = [...existingReservations, reservation];
    localStorage.setItem('reservations', JSON.stringify(updatedReservations));

    // Mark selected table as unavailable
    if (formData.tableId) {
      const updatedTables = tables.map(table =>
        table.id === parseInt(formData.tableId)
          ? { ...table, isAvailable: false, currentReservation: reservation.id }
          : table
      );
      setTables(updatedTables);
      localStorage.setItem('tables', JSON.stringify(updatedTables));
    }

    // Here you would typically send data to a backend API
    console.log('Reservation submitted:', reservation);
    setIsSubmitted(true);

    // Redirect to payment page after a short delay
    setTimeout(() => {
      navigate('/payment', { state: { reservation } });
    }, 1500);
  };

  // Filter available tables based on guest count
  const availableTables = tables.filter(table =>
    table.isAvailable && table.capacity >= parseInt(formData.guests)
  );

  if (isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded-lg text-center">
          <h2 className="text-2xl font-bold mb-2">Reservation Created!</h2>
          <p>Thank you {formData.name}. Your table reservation has been created.</p>
          <p className="mt-2">Redirecting to payment page...</p>
          <div className="mt-4 flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-900">
        Make a Reservation
      </h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date & Time
            </label>
            <input
              type="datetime-local"
              name="dateTime"
              value={formData.dateTime}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Number of Guests
            </label>
            <select
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5+">5+</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Table
            </label>
            <select
              name="tableId"
              value={formData.tableId}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Choose a table...</option>
              {availableTables.map((table) => (
                <option key={table.id} value={table.id}>
                  Table {table.number} - {table.capacity} seats ({table.pricingTier})
                </option>
              ))}
            </select>
            {availableTables.length === 0 && (
              <p className="text-red-500 text-sm mt-1">No tables available for {formData.guests} guests</p>
            )}
          </div>
          <button
            type="submit"
            disabled={availableTables.length === 0}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Reserve Table
          </button>
        </form>
      </div>
    </div>
  );
}

export default Reservation;