import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();
  const [currentAdmin] = useState(() => {
    const loggedInAdmin = localStorage.getItem('currentAdmin');
    return loggedInAdmin ? JSON.parse(loggedInAdmin) : null;
  });
  const [pricingTables, setPricingTables] = useState(() => {
    const savedTables = JSON.parse(localStorage.getItem('pricingTables') || '[]');
    if (savedTables.length === 0) {
      const defaultTables = [
        { id: 1, name: 'High', price: 100, description: 'Luxury seating with premium services', color: 'red' },
        { id: 2, name: 'Medium', price: 70, description: 'Comfortable seating with standard services', color: 'yellow' },
        { id: 3, name: 'Low', price: 50, description: 'Basic seating with essential services', color: 'green' }
      ];
      localStorage.setItem('pricingTables', JSON.stringify(defaultTables));
      return defaultTables;
    }
    return savedTables;
  });
  const [tables, setTables] = useState(() => {
    const savedTables = JSON.parse(localStorage.getItem('tables') || '[]');
    if (savedTables.length === 0) {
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
    }
    return savedTables;
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [editingTable, setEditingTable] = useState(null);
  const [editingPhysicalTable, setEditingPhysicalTable] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    color: 'red'
  });
  const [reservations, setReservations] = useState(() => {
    return JSON.parse(localStorage.getItem('reservations') || '[]');
  });
  const [payments, setPayments] = useState(() => {
    return JSON.parse(localStorage.getItem('payments') || '[]');
  });
  const [tableFormData, setTableFormData] = useState({
    number: '',
    capacity: '2',
    isAvailable: true,
    pricingTier: 'Low'
  });

  // Check if admin is logged in
  useEffect(() => {
    if (!currentAdmin) {
      navigate('/admin-login');
    }
  }, [currentAdmin, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('currentAdmin');
    navigate('/admin-login');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const openModal = (table = null) => {
    if (table) {
      setEditingTable(table);
      setFormData({
        name: table.name,
        price: table.price,
        description: table.description,
        color: table.color
      });
    } else {
      setEditingTable(null);
      setFormData({
        name: '',
        price: '',
        description: '',
        color: 'red'
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTable(null);
    setFormData({
      name: '',
      price: '',
      description: '',
      color: 'red'
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingTable) {
      // Update existing table
      const updatedTables = pricingTables.map(table =>
        table.id === editingTable.id
          ? { ...table, ...formData, price: parseInt(formData.price) }
          : table
      );
      setPricingTables(updatedTables);
      localStorage.setItem('pricingTables', JSON.stringify(updatedTables));
    } else {
      // Create new table
      const newTable = {
        id: Date.now(),
        ...formData,
        price: parseInt(formData.price)
      };
      const updatedTables = [...pricingTables, newTable];
      setPricingTables(updatedTables);
      localStorage.setItem('pricingTables', JSON.stringify(updatedTables));
    }

    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this pricing table?')) {
      const updatedTables = pricingTables.filter(table => table.id !== id);
      setPricingTables(updatedTables);
      localStorage.setItem('pricingTables', JSON.stringify(updatedTables));
    }
  };

  const getColorClasses = (color) => {
    const colors = {
      red: 'bg-red-500',
      yellow: 'bg-yellow-500',
      green: 'bg-green-500',
      blue: 'bg-blue-500',
      purple: 'bg-purple-500',
      pink: 'bg-pink-500'
    };
    return colors[color] || colors.red;
  };

  // Physical Table Management Functions
  const handleTableInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setTableFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const openTableModal = (table = null) => {
    if (table) {
      setEditingPhysicalTable(table);
      setTableFormData({
        number: table.number,
        capacity: table.capacity.toString(),
        isAvailable: table.isAvailable,
        pricingTier: table.pricingTier
      });
    } else {
      setEditingPhysicalTable(null);
      setTableFormData({
        number: '',
        capacity: '2',
        isAvailable: true,
        pricingTier: 'Low'
      });
    }
    setIsTableModalOpen(true);
  };

  const closeTableModal = () => {
    setIsTableModalOpen(false);
    setEditingPhysicalTable(null);
    setTableFormData({
      number: '',
      capacity: '2',
      isAvailable: true,
      pricingTier: 'Low'
    });
  };

  const handleTableSubmit = (e) => {
    e.preventDefault();

    if (editingPhysicalTable) {
      // Update existing table
      const updatedTables = tables.map(table =>
        table.id === editingPhysicalTable.id
          ? { ...table, ...tableFormData, number: parseInt(tableFormData.number), capacity: parseInt(tableFormData.capacity) }
          : table
      );
      setTables(updatedTables);
      localStorage.setItem('tables', JSON.stringify(updatedTables));
    } else {
      // Create new table
      const newTable = {
        id: Date.now(),
        ...tableFormData,
        number: parseInt(tableFormData.number),
        capacity: parseInt(tableFormData.capacity)
      };
      const updatedTables = [...tables, newTable];
      setTables(updatedTables);
      localStorage.setItem('tables', JSON.stringify(updatedTables));
    }

    closeTableModal();
  };

  const handleTableDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this table?')) {
      const updatedTables = tables.filter(table => table.id !== id);
      setTables(updatedTables);
      localStorage.setItem('tables', JSON.stringify(updatedTables));
    }
  };

  const toggleTableAvailability = (id) => {
    const updatedTables = tables.map(table =>
      table.id === id ? { ...table, isAvailable: !table.isAvailable } : table
    );
    setTables(updatedTables);
    localStorage.setItem('tables', JSON.stringify(updatedTables));
  };

  const handleCancelReservation = (reservationId) => {
    if (window.confirm('Are you sure you want to cancel this reservation?')) {
      // Remove reservation
      const updatedReservations = reservations.filter(r => r.id !== reservationId);
      setReservations(updatedReservations);
      localStorage.setItem('reservations', JSON.stringify(updatedReservations));

      // Find the table and make it available again
      const reservation = reservations.find(r => r.id === reservationId);
      if (reservation) {
        const updatedTables = tables.map(table =>
          table.currentReservation === reservationId
            ? { ...table, isAvailable: true, currentReservation: null }
            : table
        );
        setTables(updatedTables);
        localStorage.setItem('tables', JSON.stringify(updatedTables));
      }
    }
  };

  const handleAcceptReservation = (reservationId) => {
    if (window.confirm('Are you sure you want to accept this reservation? The table will be marked as unavailable.')) {
      // Update reservation status
      const updatedReservations = reservations.map(reservation =>
        reservation.id === reservationId
          ? { ...reservation, status: 'accepted' }
          : reservation
      );
      setReservations(updatedReservations);
      localStorage.setItem('reservations', JSON.stringify(updatedReservations));

      // Find the table and mark it as unavailable
      const reservation = reservations.find(r => r.id === reservationId);
      if (reservation) {
        const updatedTables = tables.map(table =>
          table.number === reservation.tableNumber
            ? { ...table, isAvailable: false, currentReservation: reservationId }
            : table
        );
        setTables(updatedTables);
        localStorage.setItem('tables', JSON.stringify(updatedTables));
      }
    }
  };

  const handleRejectReservation = (reservationId) => {
    if (window.confirm('Are you sure you want to reject this reservation?')) {
      // Update reservation status
      const updatedReservations = reservations.map(reservation =>
        reservation.id === reservationId
          ? { ...reservation, status: 'rejected' }
          : reservation
      );
      setReservations(updatedReservations);
      localStorage.setItem('reservations', JSON.stringify(updatedReservations));

      // Keep the table available (don't change availability since it's rejected)
    }
  };

  if (!currentAdmin) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {currentAdmin.fullName}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                      <span className="text-white text-sm font-bold">T</span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Total Tables</dt>
                      <dd className="text-lg font-medium text-gray-900">{pricingTables.length}</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                      <span className="text-white text-sm font-bold">$</span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Avg Price</dt>
                      <dd className="text-lg font-medium text-gray-900">
                        ${pricingTables.length > 0 ? Math.round(pricingTables.reduce((sum, table) => sum + table.price, 0) / pricingTables.length) : 0}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                      <span className="text-white text-sm font-bold">₹</span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">Total Payments</dt>
                      <dd className="text-lg font-medium text-gray-900">₹{payments.reduce((sum, payment) => sum + payment.amount, 0)}</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Tables Management */}
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
              <div>
                <h3 className="text-lg leading-6 font-medium text-gray-900">Pricing Tables</h3>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">Manage your restaurant's pricing tiers</p>
              </div>
              <button
                onClick={() => openModal()}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Add New Table
              </button>
            </div>

            <div className="border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                {pricingTables.map((table) => (
                  <div key={table.id} className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                    <div className={`${getColorClasses(table.color)} p-4`}>
                      <h3 className="text-xl font-bold text-white">{table.name}</h3>
                      <p className="text-white text-2xl font-bold">${table.price}</p>
                    </div>
                    <div className="p-4">
                      <p className="text-gray-600 text-sm mb-4">{table.description}</p>
                      <div className="flex justify-between">
                        <button
                          onClick={() => openModal(table)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(table.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Physical Tables Management */}
          <div className="bg-white shadow overflow-hidden sm:rounded-md mt-8">
            <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
              <div>
                <h3 className="text-lg leading-6 font-medium text-gray-900">Physical Tables</h3>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">Manage individual table numbers and availability</p>
              </div>
              <button
                onClick={() => openTableModal()}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Add New Table
              </button>
            </div>

            <div className="border-t border-gray-200">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Table #</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Capacity</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pricing Tier</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {tables.map((table) => (
                      <tr key={table.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          Table {table.number}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {table.capacity} seats
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {table.pricingTier}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => toggleTableAvailability(table.id)}
                            className={`px-2 py-1 text-xs font-medium rounded-full ${
                              table.isAvailable
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {table.isAvailable ? 'Available' : 'Occupied'}
                          </button>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button
                            onClick={() => openTableModal(table)}
                            className="text-indigo-600 hover:text-indigo-900 mr-3"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleTableDelete(table.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Current Reservations */}
          <div className="bg-white shadow overflow-hidden sm:rounded-md mt-8">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">All Reservations</h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">Manage all bookings and table assignments</p>
            </div>

            <div className="border-t border-gray-200">
              {reservations.length === 0 ? (
                <div className="px-6 py-8 text-center text-gray-500">
                  <p>No current reservations</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Table</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guests</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {reservations.map((reservation) => (
                        <tr key={reservation.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{reservation.name}</div>
                            <div className="text-sm text-gray-500">{reservation.email}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            Table {reservation.tableNumber}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(reservation.dateTime).toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {reservation.guests} guests
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              reservation.status === 'accepted' ? 'bg-green-100 text-green-800' :
                              reservation.status === 'rejected' ? 'bg-red-100 text-red-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {reservation.status === 'accepted' ? 'Accepted' :
                               reservation.status === 'rejected' ? 'Rejected' :
                               'Pending'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                            {reservation.status === 'pending' ? (
                              <>
                                <button
                                  onClick={() => handleAcceptReservation(reservation.id)}
                                  className="text-green-600 hover:text-green-900 bg-green-50 px-2 py-1 rounded"
                                >
                                  Accept
                                </button>
                                <button
                                  onClick={() => handleRejectReservation(reservation.id)}
                                  className="text-red-600 hover:text-red-900 bg-red-50 px-2 py-1 rounded"
                                >
                                  Reject
                                </button>
                              </>
                            ) : (
                              <button
                                onClick={() => handleCancelReservation(reservation.id)}
                                className="text-red-600 hover:text-red-900"
                              >
                                Cancel
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Payments Section */}
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">Payment Records</h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">Track all payments received from customers</p>
            </div>

            <div className="border-t border-gray-200">
              {payments.length === 0 ? (
                <div className="px-6 py-8 text-center text-gray-500">
                  <p>No payments received yet</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Table</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {payments.map((payment) => (
                        <tr key={payment.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{payment.customerName}</div>
                            <div className="text-sm text-gray-500">{payment.customerEmail}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            Table {payment.tableNumber}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                            ₹{payment.amount}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                            {payment.razorpay_payment_id}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(payment.paymentDate).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingTable ? 'Edit Pricing Table' : 'Add New Pricing Table'}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., Premium, Standard"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    min="0"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., 100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    rows="3"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Describe the pricing tier"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Color</label>
                  <select
                    name="color"
                    value={formData.color}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="red">Red</option>
                    <option value="yellow">Yellow</option>
                    <option value="green">Green</option>
                    <option value="blue">Blue</option>
                    <option value="purple">Purple</option>
                    <option value="pink">Pink</option>
                  </select>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                  >
                    {editingTable ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Table Modal */}
      {isTableModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingPhysicalTable ? 'Edit Table' : 'Add New Table'}
              </h3>

              <form onSubmit={handleTableSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Table Number</label>
                  <input
                    type="number"
                    name="number"
                    value={tableFormData.number}
                    onChange={handleTableInputChange}
                    required
                    min="1"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., 1, 2, 3"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Capacity (seats)</label>
                  <select
                    name="capacity"
                    value={tableFormData.capacity}
                    onChange={handleTableInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="2">2 seats</option>
                    <option value="4">4 seats</option>
                    <option value="6">6 seats</option>
                    <option value="8">8 seats</option>
                    <option value="10">10 seats</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Pricing Tier</label>
                  <select
                    name="pricingTier"
                    value={tableFormData.pricingTier}
                    onChange={handleTableInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    {pricingTables.map(tier => (
                      <option key={tier.id} value={tier.name}>{tier.name} (${tier.price})</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="isAvailable"
                    checked={tableFormData.isAvailable}
                    onChange={handleTableInputChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-900">
                    Available for reservations
                  </label>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={closeTableModal}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700"
                  >
                    {editingPhysicalTable ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;