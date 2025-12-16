import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ticketService } from '../services/ticket.service';
import toast from 'react-hot-toast';
import { FiSave, FiArrowLeft } from 'react-icons/fi';

const CreateTicket = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < 5) {
      newErrors.title = 'Title must be at least 5 characters';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      await ticketService.createTicket(formData);
      toast.success('Ticket created successfully!');
      navigate('/tickets');
    } catch (error) {
      const message = error.response?.data?.message || 'Error creating ticket';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Back Button */}
      <button onClick={() => navigate('/tickets')} className="mb-4 inline-flex items-center gap-2 text-gray-600 hover:text-gray-800">
        <FiArrowLeft className="mr-2" /> Back to Tickets
      </button>

      <div className="bg-white shadow-xl rounded-lg">
        <div className="p-6">
          <h2 className="text-2xl font-semibold mb-6">🎫 Create New Ticket</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <div className="flex justify-between items-center mb-1">
                <label className="text-sm font-medium text-gray-700">Ticket Title</label>
                <span className="text-sm text-gray-500">{formData.title.length}/200</span>
              </div>
              <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Enter a brief title for your ticket" maxLength={200} className={`w-full pr-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.title ? 'border-red-500 bg-red-50' : 'border-gray-300'}`} />
              {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Describe your issue or inquiry in detail..." rows={6} className={`w-full pr-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.description ? 'border-red-500 bg-red-50' : 'border-gray-300'}`} />
              {errors.description && <p className="mt-1 text-sm text-red-500">{errors.description}</p>}
            </div>

            <div className="mb-6 bg-blue-50 border-l-4 border-blue-200 p-4 rounded">
              <div className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="w-6 h-6 text-blue-500">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div>
                  <p className="text-sm text-blue-700">A unique <strong>Token Number</strong> and <strong>Seat Number</strong> will be automatically generated for your ticket.</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button type="button" onClick={() => navigate('/tickets')} className="flex-1 py-2.5 border rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
              <button type="submit" className={`flex-1 py-2.5 rounded-lg text-white ${loading ? 'bg-blue-500/80' : 'bg-blue-600 hover:bg-blue-700'}`} disabled={loading}>
                {loading ? <div className="h-5 w-5 mx-auto animate-spin rounded-full border-2 border-white border-t-transparent"></div> : <><FiSave className="mr-2 inline"/> Create Ticket</>}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateTicket;
