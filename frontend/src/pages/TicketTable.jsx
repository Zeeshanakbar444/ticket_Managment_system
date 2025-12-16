import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ticketService } from '../services/ticket.service';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import toast from 'react-hot-toast';
import { FiPlus, FiSearch, FiFilter, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const TicketTable = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  useEffect(() => {
    fetchTickets();
  }, [currentPage, statusFilter]);

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: 10,
        status: statusFilter,
        search: search
      };
      const response = await ticketService.getTickets(params);
      setTickets(response.tickets);
      setTotalPages(response.totalPages);
      setTotal(response.total);
    } catch (error) {
      toast.error('Error fetching tickets');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchTickets();
  };

  const handleRowClick = (ticketId) => {
    navigate(`/tickets/${ticketId}`);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const truncateText = (text, maxLength = 50) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{isAdmin() ? 'All Tickets' : 'My Tickets'}</h1>
          <p className="text-gray-500">{total} {total === 1 ? 'ticket' : 'tickets'} found</p>
        </div>
        <button onClick={() => navigate('/tickets/create')} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
          <FiPlus /> Create Ticket
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white shadow-md rounded-lg">
        <div className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="flex-1">
              <div className="flex w-full">
                <input type="text" placeholder="Search tickets..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-3 pr-3 py-2.5 border rounded-l-lg focus:outline-none" />
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-r-lg">
                  <FiSearch />
                </button>
              </div>
            </form>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <FiFilter className="text-gray-500" />
              <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }} className="py-2.5 px-3 border rounded-lg focus:outline-none">
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="answered">Answered</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>
            </div>
          ) : tickets.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🎫</div>
              <h3 className="text-xl font-semibold text-gray-600">No tickets found</h3>
              <p className="text-gray-500 mt-2">Create your first ticket to get started</p>
              <button onClick={() => navigate('/tickets/create')} className="mt-4 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
                <FiPlus /> Create Ticket
              </button>
            </div>
          ) : (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No #</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Inquiry</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {tickets.map((ticket, idx) => (
                  <tr key={ticket._id} onClick={() => handleRowClick(ticket._id)} className={`cursor-pointer hover:bg-gray-50 ${idx % 2 === 0 ? '' : 'bg-gray-50'}`}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{ticket.ticketNumber}</td>
                    <td className="px-6 py-4 whitespace-normal">
                      <p className="font-medium text-gray-900">{truncateText(ticket.title, 40)}</p>
                      <p className="text-sm text-gray-500">{truncateText(ticket.description, 50)}</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={ticket.status} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{formatDate(ticket.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 py-4 border-t">
            <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="px-3 py-1 rounded-md border bg-white hover:bg-gray-50">
              <FiChevronLeft />
            </button>
            <div className="flex gap-1">
              {[...Array(totalPages)].map((_, idx) => (
                <button key={idx + 1} onClick={() => setCurrentPage(idx + 1)} className={`px-3 py-1 rounded-md ${currentPage === idx + 1 ? 'bg-blue-600 text-white' : 'bg-white border hover:bg-gray-50'}`}>
                  {idx + 1}
                </button>
              ))}
            </div>
            <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} className="px-3 py-1 rounded-md border bg-white hover:bg-gray-50">
              <FiChevronRight />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketTable;
