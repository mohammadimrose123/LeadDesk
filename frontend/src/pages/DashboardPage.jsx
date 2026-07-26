import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from '../components/Sidebar';
import { StatsCard } from '../components/StatsCard';
import { TableRowSkeleton, CardSkeleton } from '../components/SkeletonLoader';
import { Modal } from '../components/Modal';
import { Toast } from '../components/Toast';
import { leadService } from '../services/leadService';
import {
  Users,
  Sparkles,
  PhoneCall,
  CheckCircle2,
  Search,
  Filter,
  Download,
  RefreshCw,
  Trash2,
  Menu,
  ChevronLeft,
  ChevronRight,
  Clock,
  Inbox,
  AlertCircle
} from 'lucide-react';

export const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [leads, setLeads] = useState([]);
  const [page, setPage] = useState(0);
  const [pageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortDir, setSortDir] = useState('desc');

  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Modal & Toast states
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, leadId: null, leadName: '' });
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  // Fetch Dashboard Stats
  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const res = await leadService.getStats();
      if (res.success) {
        setStats(res.data);
      }
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // Fetch Leads List
  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const res = await leadService.getLeads({
        search,
        status: statusFilter,
        page,
        size: pageSize,
        sortBy,
        sortDir,
      });

      if (res.success && res.data) {
        setLeads(res.data.content);
        setTotalPages(res.data.totalPages);
        setTotalElements(res.data.totalElements);
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to load leads list', 'error');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, page, pageSize, sortBy, sortDir]);

  // Initial load
  useEffect(() => {
    fetchStats();
    fetchLeads();
  }, [fetchStats, fetchLeads]);

  // Auto Refresh Interval
  useEffect(() => {
    let interval;
    if (autoRefresh) {
      interval = setInterval(() => {
        fetchStats();
        fetchLeads();
      }, 15000);
    }
    return () => clearInterval(interval);
  }, [autoRefresh, fetchStats, fetchLeads]);

  // Handle Search Input Change
  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(0); // Reset to first page
  };

  // Handle Status Pill Filter Change
  const handleFilterChange = (status) => {
    setStatusFilter(status);
    setPage(0);
  };

  // Handle Inline Status Change
  const handleStatusChange = async (leadId, newStatus) => {
    try {
      const res = await leadService.updateStatus(leadId, newStatus);
      if (res.success) {
        setLeads((prevLeads) =>
          prevLeads.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l))
        );
        showToast(`Lead status updated to ${newStatus}`);
        fetchStats(); // Update counters
      }
    } catch (err) {
      showToast('Failed to update lead status', 'error');
    }
  };

  // Handle Delete Click
  const openDeleteModal = (lead) => {
    setDeleteModal({ isOpen: true, leadId: lead.id, leadName: lead.name });
  };

  const confirmDelete = async () => {
    if (!deleteModal.leadId) return;
    setDeleting(true);
    try {
      const res = await leadService.deleteLead(deleteModal.leadId);
      if (res.success) {
        showToast('Lead deleted successfully');
        setDeleteModal({ isOpen: false, leadId: null, leadName: '' });
        fetchLeads();
        fetchStats();
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete lead', 'error');
    } finally {
      setDeleting(false);
    }
  };

  // Export CSV
  const handleExportCsv = async () => {
    try {
      await leadService.exportCsv(search, statusFilter);
      showToast('CSV export downloaded successfully');
    } catch (err) {
      showToast('Failed to export CSV file', 'error');
    }
  };

  // Status Badge Helper
  const getStatusBadge = (status) => {
    switch (status) {
      case 'NEW':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-200 dark:border-amber-800';
      case 'CONTACTED':
        return 'bg-sky-100 text-sky-800 dark:bg-sky-950/80 dark:text-sky-300 border-sky-200 dark:border-sky-800';
      case 'CLOSED':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      
      {/* Toast Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModal.isOpen}
        title="Delete Lead Record"
        message={`Are you sure you want to permanently delete lead record for "${deleteModal.leadName}"? This action cannot be undone.`}
        confirmText="Delete Lead"
        cancelText="Cancel"
        isDanger={true}
        isLoading={deleting}
        onConfirm={confirmDelete}
        onClose={() => setDeleteModal({ isOpen: false, leadId: null, leadName: '' })}
      />

      {/* Sidebar Navigation */}
      <Sidebar isOpen={mobileSidebarOpen} onClose={() => setMobileSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top App Bar */}
        <header className="h-16 px-4 sm:px-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="md:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 hidden sm:block">
              Lead Management Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Auto Refresh Toggle */}
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                autoRefresh
                  ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-200 text-emerald-700 dark:text-emerald-300'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              }`}
              title="Auto-refresh list every 15 seconds"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${autoRefresh ? 'animate-spin text-emerald-600' : ''}`} />
              <span className="hidden sm:inline">Auto-refresh</span>
            </button>

            {/* Manual Refresh */}
            <button
              onClick={() => {
                fetchStats();
                fetchLeads();
                showToast('Refreshed latest lead data');
              }}
              className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Refresh Data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="p-4 sm:p-8 space-y-8 max-w-7xl w-full mx-auto">
          
          {/* KPI Analytics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {statsLoading ? (
              <>
                <CardSkeleton />
                <CardSkeleton />
                <CardSkeleton />
                <CardSkeleton />
              </>
            ) : (
              <>
                <StatsCard
                  title="Total Leads"
                  value={stats?.totalLeads}
                  icon={Users}
                  color="indigo"
                  subtitle="All captured inquiries"
                />
                <StatsCard
                  title="New Leads"
                  value={stats?.newLeads}
                  icon={Sparkles}
                  color="amber"
                  subtitle="Requires immediate review"
                />
                <StatsCard
                  title="Contacted Leads"
                  value={stats?.contactedLeads}
                  icon={PhoneCall}
                  color="blue"
                  subtitle="In active communication"
                />
                <StatsCard
                  title="Closed Leads"
                  value={stats?.closedLeads}
                  icon={CheckCircle2}
                  color="emerald"
                  subtitle="Successfully converted"
                />
              </>
            )}
          </div>

          {/* Table Control Header & Filters */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              
              {/* Search Bar */}
              <div className="relative flex-1 max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={search}
                  onChange={handleSearchChange}
                  placeholder="Search by name, email, or message..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-xl text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-slate-800 transition-all"
                />
              </div>

              {/* Action Toolbar */}
              <div className="flex items-center gap-3">
                
                {/* Export CSV */}
                <button
                  onClick={handleExportCsv}
                  className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>Export CSV</span>
                </button>

              </div>
            </div>

            {/* Status Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-slate-100 dark:border-slate-800/80">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2 flex items-center gap-1">
                <Filter className="w-3 h-3" /> Status:
              </span>

              {['ALL', 'NEW', 'CONTACTED', 'CLOSED'].map((st) => (
                <button
                  key={st}
                  onClick={() => handleFilterChange(st)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    statusFilter === st
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/20'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

          </div>

          {/* Table Container */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-200/80 dark:border-slate-800 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Budget</th>
                    <th className="px-6 py-4">Message</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Created Date</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-sm">
                  {loading ? (
                    <TableRowSkeleton rows={5} />
                  ) : leads.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-6 py-16 text-center">
                        <div className="flex flex-col items-center justify-center max-w-sm mx-auto">
                          <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 mb-3">
                            <Inbox className="w-6 h-6" />
                          </div>
                          <h3 className="font-bold text-slate-900 dark:text-slate-100">No leads found</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            No lead records match your search criteria or status filter.
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    leads.map((lead) => (
                      <tr
                        key={lead.id}
                        className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <td className="px-6 py-4 font-semibold text-slate-900 dark:text-slate-100">
                          {lead.name}
                        </td>
                        <td className="px-6 py-4 text-slate-600 dark:text-slate-300 font-mono text-xs">
                          {lead.email}
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            {lead.budget}
                          </span>
                        </td>
                        <td className="px-6 py-4 max-w-xs truncate text-slate-500 dark:text-slate-400" title={lead.message}>
                          {lead.message}
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={lead.status}
                            onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                            className={`px-3 py-1 rounded-xl text-xs font-bold border transition-colors cursor-pointer focus:outline-none ${getStatusBadge(
                              lead.status
                            )}`}
                          >
                            <option value="NEW" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">NEW</option>
                            <option value="CONTACTED" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">CONTACTED</option>
                            <option value="CLOSED" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">CLOSED</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          {lead.createdAt ? new Date(lead.createdAt).toLocaleDateString() : 'N/A'}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => openDeleteModal(lead)}
                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-xl transition-colors"
                            title="Delete Lead"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="px-6 py-4 bg-slate-50/50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Showing <span className="font-bold text-slate-900 dark:text-slate-100">{leads.length}</span> of{' '}
                <span className="font-bold text-slate-900 dark:text-slate-100">{totalElements}</span> total leads
              </p>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0 || loading}
                  className="p-2 rounded-xl text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors"
                  title="Previous Page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-bold px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg">
                  Page {page + 1} of {Math.max(1, totalPages)}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                  disabled={page >= totalPages - 1 || loading}
                  className="p-2 rounded-xl text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors"
                  title="Next Page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
};
