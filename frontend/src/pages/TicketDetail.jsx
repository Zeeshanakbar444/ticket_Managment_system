import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ticketService } from '../services/ticket.service';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiCalendar, FiHash, FiUser, FiTag } from 'react-icons/fi';

const TicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('');

  useEffect(() => {
    fetchTicket();
  }, [id]);

  const fetchTicket = async () => {
    setLoading(true);
    try {
      const response = await ticketService.getTicket(id);
      setTicket(response.ticket);
      setSelectedStatus(response.ticket.status);
    } catch (error) {
      toast.error('Error fetching ticket');
      navigate('/tickets');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    if (selectedStatus === ticket.status) {
      toast.error('Please select a different status');
      return;
    }

    setUpdating(true);
    try {
      const response = await ticketService.updateTicketStatus(id, selectedStatus);
      setTicket(response.ticket);
      toast.success('Status updated successfully!');
    } catch (error) {
      const message = error.response?.data?.message || 'Error updating status';
      toast.error(message);
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold">Ticket not found</h2>
        <button onClick={() => navigate('/tickets')} className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Back to Tickets
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <button onClick={() => navigate('/tickets')} className="mb-4 inline-flex items-center gap-2 text-gray-600 hover:text-gray-800">
        <FiArrowLeft /> Back to Tickets
      </button>

      <div className="bg-white shadow-xl rounded-lg">
        <div className="p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-semibold">{ticket.title}</h2>
              <p className="text-gray-500 mt-1">Ticket #{ticket.ticketNumber}</p>
            </div>
            <StatusBadge status={ticket.status} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <FiHash className="text-blue-600 text-xl" />
              <div>
                <p className="text-sm text-gray-500">Token Number</p>
                <p className="font-semibold">{ticket.tokenNumber}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <FiTag className="text-blue-600 text-xl" />
              <div>
                <p className="text-sm text-gray-500">Seat Number</p>
                <p className="font-semibold">{ticket.seatNumber}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <FiCalendar className="text-blue-600 text-xl" />
              <div>
                <p className="text-sm text-gray-500">Created Date</p>
                <p className="font-semibold">{formatDate(ticket.createdAt)}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <FiUser className="text-blue-600 text-xl" />
              <div>
                <p className="text-sm text-gray-500">Created By</p>
                <p className="font-semibold">{ticket.createdBy?.name || 'Unknown'}</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-lg mb-2">Description</h3>
            <div className="p-4 bg-gray-50 rounded-lg whitespace-pre-wrap">{ticket.description}</div>
          </div>

          {isAdmin() && (
            <div className="border-t pt-6">
              <h3 className="font-semibold text-lg mb-4">Update Status (Admin)</h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="flex-1 py-2.5 px-3 border rounded-lg">
                  <option value="pending">Pending</option>
                  <option value="answered">Answered</option>
                  <option value="closed">Closed</option>
                </select>
                <button onClick={handleStatusUpdate} className={`py-2.5 px-4 rounded-lg bg-blue-600 text-white ${updating ? 'opacity-70' : 'hover:bg-blue-700'}`} disabled={updating || selectedStatus === ticket.status}>
                  {updating ? <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent mx-auto"></div> : 'Update Status'}
                </button>
              </div>
            </div>
          )}

          {!isAdmin() && (
            <div className="mt-4 bg-yellow-50 border-l-4 border-yellow-300 p-4 rounded">
              <div className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-yellow-500" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span>You can only view the ticket status. Contact an admin to update it.</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketDetail;
