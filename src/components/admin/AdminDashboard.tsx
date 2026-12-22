import React, { useState } from 'react';
import {
  FolderKanban,
  Layers,
  Settings as SettingsIcon,
  Plus,
  Search,
  Star,
  Eye,
  Edit2,
  Trash2,
  LogOut,
  Sparkles,
  Check,
  Globe,
  MessageCircle,
  Download,
  Upload,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';
import { Category, Project, StudioSettings } from '../../types';
import {
  saveProject,
  deleteProject,
  toggleProjectPublished,
  toggleProjectFeatured,
  saveCategory,
  deleteCategory,
  saveStudioSettings,
  adminLogout,
  exportCatalogData,
  importCatalogData,
  resetToSampleData,
} from '../../services/storage';
import { ProjectEditorModal } from './ProjectEditorModal';
import { CategoryEditorModal } from './CategoryEditorModal';

interface AdminDashboardProps {
  projects: Project[];
  categories: Category[];
  settings: StudioSettings;
  onPreviewProject: (project: Project) => void;
  onCloseAdmin: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  projects,
  categories,
  settings,
  onPreviewProject,
  onCloseAdmin,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'categories' | 'settings' | 'backup'>('overview');
  const [projectSearch, setProjectSearch] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');

  // Modals state
  const [projectEditorOpen, setProjectEditorOpen] = useState(false);
  const [projectToEdit, setProjectToEdit] = useState<Project | null>(null);

  const [categoryEditorOpen, setCategoryEditorOpen] = useState(false);
  const [categoryToEdit, setCategoryToEdit] = useState<Category | null>(null);

  // Settings form state
  const [studioSettings, setStudioSettings] = useState<StudioSettings>(settings);
  const [settingsSavedToast, setSettingsSavedToast] = useState(false);

  // Backup state
  const [importJsonText, setImportJsonText] = useState('');
  const [backupMessage, setBackupMessage] = useState('');

  // Stats
  const totalProjects = projects.length;
  const publishedProjects = projects.filter((p) => p.published).length;
  const featuredProjects = projects.filter((p) => p.featured).length;
  const totalCategories = categories.length;

  const handleLogout = () => {
    adminLogout();
    onCloseAdmin();
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveStudioSettings(studioSettings);
    setSettingsSavedToast(true);
    setTimeout(() => setSettingsSavedToast(false), 3000);
  };

  const handleExportData = () => {
    const json = exportCatalogData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chartis-donis-catalog-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportData = () => {
    if (!importJsonText.trim()) return;
    const success = importCatalogData(importJsonText);
    if (success) {
      setBackupMessage('Catalog imported successfully!');
      setImportJsonText('');
      setTimeout(() => setBackupMessage(''), 4000);
    } else {
      setBackupMessage('Invalid JSON data format. Please verify the backup file.');
    }
  };

  const handleResetSample = () => {
    if (window.confirm('Reset all catalog projects, categories, and settings to the initial curated Kenyan wedding collection? Any custom uploads will be replaced.')) {
      resetToSampleData();
      setBackupMessage('Catalog restored to initial studio samples!');
      setTimeout(() => setBackupMessage(''), 4000);
    }
  };

  // Filtered projects for management table
  const displayedProjects = projects.filter((p) => {
    if (selectedCategoryFilter !== 'all' && p.categoryId !== selectedCategoryFilter) return false;
    if (projectSearch.trim()) {
      const q = projectSearch.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.materials?.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const getCategoryName = (catId: string) => {
    return categories.find((c) => c.id === catId)?.name || 'Uncategorized';
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24 text-[#141414]">
      {/* Top Admin Navigation */}
      <div className="bg-[#141414] text-[#FAF8F5] px-4 sm:px-8 py-4 border-b border-[#2C2C2C] sticky top-0 z-30 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#C5A869] text-[#141414] font-serif font-bold flex items-center justify-center text-base">
            C&amp;D
          </div>
          <div>
            <h1 className="font-serif text-lg font-medium tracking-wide text-[#FAF8F5]">
              Chartis &amp; Donis Atelier Manager
            </h1>
            <span className="text-[10px] uppercase tracking-widest text-[#C5A869]">
              Portfolio, Catalog &amp; WhatsApp Control
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onCloseAdmin}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#2B2B2B] hover:bg-[#3B3B3B] text-xs uppercase tracking-wider font-semibold text-[#FAF8F5] transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-[#C5A869]" />
            <span>View Public Website</span>
          </button>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-red-800 text-red-300 hover:bg-red-950/50 text-xs uppercase tracking-wider font-semibold transition-colors"
            title="Sign out of admin session"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-[#E8DFC9] overflow-x-auto pb-px mb-8 scrollbar-none">
          {[
            { id: 'overview', label: 'Overview', icon: Sparkles },
            { id: 'projects', label: `Projects (${totalProjects})`, icon: FolderKanban },
            { id: 'categories', label: `Categories (${totalCategories})`, icon: Layers },
            { id: 'settings', label: 'Studio Settings', icon: SettingsIcon },
            { id: 'backup', label: 'Backup & Data', icon: Download },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 text-xs uppercase tracking-wider font-semibold border-b-2 transition-all whitespace-nowrap ${
                  isActive
                    ? 'border-[#141414] text-[#141414] bg-[#F5F2EB]/80'
                    : 'border-transparent text-[#7A7265] hover:text-[#141414] hover:bg-[#FAF8F5]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#C5A869]' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ================= OVERVIEW TAB ================= */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-[#FAF8F5] border border-[#E8DFC9] p-6 shadow-sm">
                <span className="text-[11px] uppercase tracking-widest text-[#7A7265] font-medium block mb-1">
                  Total Projects
                </span>
                <span className="font-serif text-4xl text-[#141414] font-light">{totalProjects}</span>
                <span className="text-[11px] text-[#8A8275] block mt-1">Products in archive</span>
              </div>

              <div className="bg-[#FAF8F5] border border-[#E8DFC9] p-6 shadow-sm">
                <span className="text-[11px] uppercase tracking-widest text-[#7A7265] font-medium block mb-1">
                  Published Live
                </span>
                <span className="font-serif text-4xl text-emerald-800 font-light">{publishedProjects}</span>
                <span className="text-[11px] text-emerald-700 block mt-1">Visible on website</span>
              </div>

              <div className="bg-[#FAF8F5] border border-[#E8DFC9] p-6 shadow-sm">
                <span className="text-[11px] uppercase tracking-widest text-[#7A7265] font-medium block mb-1">
                  Homepage Featured
                </span>
                <span className="font-serif text-4xl text-[#C5A869] font-light">{featuredProjects}</span>
                <span className="text-[11px] text-[#7A6335] block mt-1">Highlighted in Hero</span>
              </div>

              <div className="bg-[#FAF8F5] border border-[#E8DFC9] p-6 shadow-sm">
                <span className="text-[11px] uppercase tracking-widest text-[#7A7265] font-medium block mb-1">
                  Active Categories
                </span>
                <span className="font-serif text-4xl text-[#141414] font-light">{totalCategories}</span>
                <span className="text-[11px] text-[#8A8275] block mt-1">Wedding disciplines</span>
              </div>
            </div>

            {/* Quick Actions & Recent Uploads */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 bg-[#FAF8F5] border border-[#E8DFC9] p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-serif text-xl text-[#141414] font-medium">Recent Portfolio Uploads</h3>
                    <p className="text-xs text-[#7A7265]">Latest commissions added to the studio catalog</p>
                  </div>
                  <button
                    onClick={() => {
                      setProjectToEdit(null);
                      setProjectEditorOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-wider font-semibold hover:bg-[#2C2C2C]"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#C5A869]" />
                    <span>Add Project</span>
                  </button>
                </div>

                <div className="divide-y divide-[#EFECE6]">
                  {projects.slice(0, 5).map((project) => (
                    <div key={project.id} className="py-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={project.coverImage || project.images[0]}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 object-cover border border-[#D9CEB8] shrink-0"
                        />
                        <div>
                          <h4 className="text-xs font-semibold text-[#141414] line-clamp-1">{project.title}</h4>
                          <span className="text-[11px] text-[#7A7265]">{getCategoryName(project.categoryId)}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onPreviewProject(project)}
                          className="p-1.5 text-[#7A7265] hover:text-[#141414]"
                          title="Preview in Lightbox"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setProjectToEdit(project);
                            setProjectEditorOpen(true);
                          }}
                          className="p-1.5 text-[#7A7265] hover:text-[#141414]"
                          title="Edit Project"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Studio Quick Info */}
              <div className="lg:col-span-4 bg-[#F5F2EB] border border-[#E8DFC9] p-6 space-y-4">
                <span className="text-xs uppercase tracking-widest text-[#7A6335] font-semibold block">
                  Connected Inquiry WhatsApp
                </span>
                <div className="p-4 bg-[#FAF8F5] border border-[#D9CEB8] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#7A7265]">Active Phone:</span>
                    <strong className="text-[#141414]">+{settings.whatsAppNumber}</strong>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#7A7265]">Studio:</span>
                    <span className="text-[#141414] truncate font-medium">{settings.businessName}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#7A7265]">Location:</span>
                    <span className="text-[#141414] truncate font-medium">Hazina Trade Centre, Nairobi</span>
                  </div>
                </div>

                <p className="text-xs text-[#554E42] leading-relaxed font-light">
                  When clients click &ldquo;I WANT SOMETHING LIKE THIS&rdquo; or request a quote, WhatsApp will open directly with this number pre-filled with the product specifications.
                </p>

                <button
                  onClick={() => setActiveTab('settings')}
                  className="w-full py-2.5 bg-[#FAF8F5] border border-[#141414] text-[#141414] text-xs uppercase tracking-widest font-semibold hover:bg-[#141414] hover:text-[#FAF8F5] transition-colors"
                >
                  Configure Studio Settings
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= PROJECTS TAB ================= */}
        {activeTab === 'projects' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Header & Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1 max-w-md">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                    placeholder="Filter projects by title, materials, tags..."
                    className="w-full bg-[#FAF8F5] border border-[#D9CEB8] pl-9 pr-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
                  />
                  <Search className="w-4 h-4 text-[#7A7265] absolute left-3 top-1/2 -translate-y-1/2" />
                </div>

                <select
                  value={selectedCategoryFilter}
                  onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                  className="bg-[#FAF8F5] border border-[#D9CEB8] px-3 py-2 text-xs text-[#141414]"
                >
                  <option value="all">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => {
                  setProjectToEdit(null);
                  setProjectEditorOpen(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-widest font-semibold hover:bg-[#2C2C2C] shadow-sm shrink-0"
              >
                <Plus className="w-4 h-4 text-[#C5A869]" />
                <span>Add New Project</span>
              </button>
            </div>

            {/* Projects Table */}
            <div className="bg-[#FAF8F5] border border-[#E8DFC9] overflow-x-auto shadow-sm">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F5F2EB] text-[#141414] uppercase tracking-wider text-[10px] font-semibold border-b border-[#E8DFC9]">
                  <tr>
                    <th className="p-3.5">Image</th>
                    <th className="p-3.5">Product / Project Name</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5 text-center">Featured</th>
                    <th className="p-3.5 text-center">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE6]">
                  {displayedProjects.map((project) => {
                    return (
                      <tr key={project.id} className="hover:bg-[#F9F7F2] transition-colors">
                        {/* Image */}
                        <td className="p-3.5 w-16">
                          <img
                            src={project.coverImage || project.images[0]}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 object-cover border border-[#D9CEB8]"
                          />
                        </td>

                        {/* Title */}
                        <td className="p-3.5 max-w-xs">
                          <span className="font-medium text-[#141414] block text-sm">{project.title}</span>
                          <span className="text-[11px] text-[#7A7265] truncate block">
                            {project.materials || 'Custom handcrafted suite'}
                          </span>
                        </td>

                        {/* Category */}
                        <td className="p-3.5 text-[#5C5549]">{getCategoryName(project.categoryId)}</td>

                        {/* Featured */}
                        <td className="p-3.5 text-center">
                          <button
                            onClick={() => toggleProjectFeatured(project.id)}
                            className={`p-1.5 rounded transition-colors ${
                              project.featured
                                ? 'text-[#C5A869] hover:text-[#9E8046]'
                                : 'text-[#D9CEB8] hover:text-[#7A7265]'
                            }`}
                            title={project.featured ? 'Remove from featured' : 'Mark as featured'}
                          >
                            <Star className="w-4 h-4 fill-current" />
                          </button>
                        </td>

                        {/* Status */}
                        <td className="p-3.5 text-center">
                          <button
                            onClick={() => toggleProjectPublished(project.id)}
                            className={`px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider rounded-full transition-colors ${
                              project.published
                                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                            }`}
                          >
                            {project.published ? 'Published' : 'Draft'}
                          </button>
                        </td>

                        {/* Actions */}
                        <td className="p-3.5 text-right space-x-1">
                          <button
                            onClick={() => onPreviewProject(project)}
                            className="p-1.5 text-[#7A7265] hover:text-[#141414]"
                            title="Preview client view"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              setProjectToEdit(project);
                              setProjectEditorOpen(true);
                            }}
                            className="p-1.5 text-[#7A7265] hover:text-[#141414]"
                            title="Edit project"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete "${project.title}" from portfolio?`)) {
                                deleteProject(project.id);
                              }
                            }}
                            className="p-1.5 text-red-500 hover:text-red-700"
                            title="Delete project"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {displayedProjects.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-xs text-[#7A7265]">
                        No portfolio projects found matching your filter criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= CATEGORIES TAB ================= */}
        {activeTab === 'categories' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-2xl text-[#141414] font-medium">Portfolio Categories</h3>
                <p className="text-xs text-[#7A7265]">
                  Manage the categories displayed in navigation, filters, and collection pages.
                </p>
              </div>

              <button
                onClick={() => {
                  setCategoryToEdit(null);
                  setCategoryEditorOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-widest font-semibold hover:bg-[#2C2C2C]"
              >
                <Plus className="w-4 h-4 text-[#C5A869]" />
                <span>New Category</span>
              </button>
            </div>

            <div className="bg-[#FAF8F5] border border-[#E8DFC9] overflow-x-auto shadow-sm">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F5F2EB] text-[#141414] uppercase tracking-wider text-[10px] font-semibold border-b border-[#E8DFC9]">
                  <tr>
                    <th className="p-3.5">Order</th>
                    <th className="p-3.5">Cover</th>
                    <th className="p-3.5">Name</th>
                    <th className="p-3.5">Description</th>
                    <th className="p-3.5">Items</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE6]">
                  {categories.map((cat) => {
                    const itemCount = projects.filter((p) => p.categoryId === cat.id).length;
                    return (
                      <tr key={cat.id} className="hover:bg-[#F9F7F2] transition-colors">
                        <td className="p-3.5 font-bold text-[#7A6335]">#{cat.displayOrder}</td>
                        <td className="p-3.5">
                          <img
                            src={cat.coverImage}
                            alt={cat.name}
                            referrerPolicy="no-referrer"
                            className="w-12 h-9 object-cover border border-[#D9CEB8]"
                          />
                        </td>
                        <td className="p-3.5 font-medium text-[#141414]">{cat.name}</td>
                        <td className="p-3.5 text-[#5C5549] max-w-sm truncate">{cat.description}</td>
                        <td className="p-3.5 text-[#7A7265]">{itemCount} items</td>
                        <td className="p-3.5 text-right space-x-2">
                          <button
                            onClick={() => {
                              setCategoryToEdit(cat);
                              setCategoryEditorOpen(true);
                            }}
                            className="p-1.5 text-[#7A7265] hover:text-[#141414]"
                            title="Edit Category"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete category "${cat.name}"? Existing projects will remain uncategorized.`)) {
                                deleteCategory(cat.id);
                              }
                            }}
                            className="p-1.5 text-red-500 hover:text-red-700"
                            title="Delete Category"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= SETTINGS TAB ================= */}
        {activeTab === 'settings' && (
          <div className="max-w-3xl bg-[#FAF8F5] border border-[#E8DFC9] p-6 sm:p-10 shadow-sm animate-in fade-in duration-200">
            <div className="mb-8">
              <span className="text-[10px] uppercase tracking-widest text-[#7A6335] font-semibold block mb-1">
                Studio Credentials &amp; Contact
              </span>
              <h3 className="font-serif text-2xl text-[#141414] font-medium">
                Atelier Settings &amp; WhatsApp Integration
              </h3>
              <p className="text-xs text-[#7A7265] mt-1">
                Configure business information, contact details, and the WhatsApp number used for all client quote requests.
              </p>
            </div>

            {settingsSavedToast && (
              <div className="mb-6 p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Settings successfully saved! Public site updated immediately.</span>
              </div>
            )}

            <form onSubmit={handleSaveSettings} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                    Business Name
                  </label>
                  <input
                    type="text"
                    required
                    value={studioSettings.businessName}
                    onChange={(e) => setStudioSettings({ ...studioSettings, businessName: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                    Brand Tagline / Positioning
                  </label>
                  <input
                    type="text"
                    value={studioSettings.tagline}
                    onChange={(e) => setStudioSettings({ ...studioSettings, tagline: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                  About Atelier Statement
                </label>
                <textarea
                  rows={2}
                  value={studioSettings.shortBio}
                  onChange={(e) => setStudioSettings({ ...studioSettings, shortBio: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#D9CEB8] p-3 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
                />
              </div>

              {/* WhatsApp Number & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#E8DFC9]">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1 flex items-center justify-between">
                    <span>WhatsApp Number (Required)</span>
                    <span className="text-[#25D366] font-bold">254... format</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={studioSettings.whatsAppNumber}
                    onChange={(e) => setStudioSettings({ ...studioSettings, whatsAppNumber: e.target.value })}
                    placeholder="e.g. 254712345678"
                    className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
                  />
                  <span className="text-[11px] text-[#7A7265] mt-1 block">
                    Digits only (country code + number, e.g. 254700000000)
                  </span>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                    Display Phone Number
                  </label>
                  <input
                    type="text"
                    value={studioSettings.phone}
                    onChange={(e) => setStudioSettings({ ...studioSettings, phone: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                    Studio Email Address
                  </label>
                  <input
                    type="email"
                    value={studioSettings.email}
                    onChange={(e) => setStudioSettings({ ...studioSettings, email: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                    Studio Working Hours
                  </label>
                  <input
                    type="text"
                    value={studioSettings.workingHours}
                    onChange={(e) => setStudioSettings({ ...studioSettings, workingHours: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
                  />
                </div>
              </div>

              {/* Physical Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#E8DFC9]">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                    Physical Address
                  </label>
                  <input
                    type="text"
                    value={studioSettings.address}
                    onChange={(e) => setStudioSettings({ ...studioSettings, address: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                    Floor &amp; Building Details
                  </label>
                  <input
                    type="text"
                    value={studioSettings.floor}
                    onChange={(e) => setStudioSettings({ ...studioSettings, floor: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
                  />
                </div>
              </div>

              {/* Social Media & Google Maps */}
              <div className="space-y-4 pt-2 border-t border-[#E8DFC9]">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                    Google Maps URL
                  </label>
                  <input
                    type="url"
                    value={studioSettings.googleMapsUrl}
                    onChange={(e) => setStudioSettings({ ...studioSettings, googleMapsUrl: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                      Instagram URL
                    </label>
                    <input
                      type="url"
                      value={studioSettings.instagram}
                      onChange={(e) => setStudioSettings({ ...studioSettings, instagram: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2 text-xs text-[#141414]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                      Facebook URL
                    </label>
                    <input
                      type="url"
                      value={studioSettings.facebook}
                      onChange={(e) => setStudioSettings({ ...studioSettings, facebook: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2 text-xs text-[#141414]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                      TikTok URL
                    </label>
                    <input
                      type="url"
                      value={studioSettings.tiktok}
                      onChange={(e) => setStudioSettings({ ...studioSettings, tiktok: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2 text-xs text-[#141414]"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="px-8 py-3 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-widest font-semibold hover:bg-[#2C2C2C] transition-colors shadow-sm"
                >
                  Save Studio Settings
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ================= BACKUP & DATA TAB ================= */}
        {activeTab === 'backup' && (
          <div className="max-w-3xl bg-[#FAF8F5] border border-[#E8DFC9] p-6 sm:p-10 space-y-8 animate-in fade-in duration-200">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#7A6335] font-semibold block mb-1">
                Data Sovereignty &amp; Continuity
              </span>
              <h3 className="font-serif text-2xl text-[#141414] font-medium">
                Catalog Backup &amp; Synchronization
              </h3>
              <p className="text-xs text-[#7A7265] mt-1">
                Export your full studio catalog (all categories, projects, images, and settings) as a portable JSON file, or restore from a previous backup.
              </p>
            </div>

            {backupMessage && (
              <div className="p-3.5 bg-[#EFE8D8] border border-[#D9CEB8] text-[#7A6335] text-xs flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C5A869]" />
                <span>{backupMessage}</span>
              </div>
            )}

            {/* Export */}
            <div className="p-5 bg-[#F5F2EB] border border-[#E8DFC9] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <strong className="block text-xs uppercase tracking-wider text-[#141414]">
                  Download Full Catalog Archive
                </strong>
                <span className="text-xs text-[#7A7265]">
                  Saves all {projects.length} creations and {categories.length} categories to a .json file.
                </span>
              </div>
              <button
                onClick={handleExportData}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-widest font-semibold hover:bg-[#2C2C2C] shrink-0"
              >
                <Download className="w-4 h-4 text-[#C5A869]" />
                <span>Export JSON</span>
              </button>
            </div>

            {/* Import */}
            <div className="space-y-3">
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414]">
                Restore Catalog from JSON
              </label>
              <textarea
                rows={4}
                value={importJsonText}
                onChange={(e) => setImportJsonText(e.target.value)}
                placeholder="Paste exported catalog JSON content here..."
                className="w-full bg-[#FAF8F5] border border-[#D9CEB8] p-3 text-xs font-mono text-[#141414] focus:outline-none focus:border-[#C5A869]"
              />
              <button
                onClick={handleImportData}
                disabled={!importJsonText.trim()}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-widest font-semibold hover:bg-[#2C2C2C] disabled:opacity-40"
              >
                <Upload className="w-4 h-4 text-[#C5A869]" />
                <span>Import Catalog Data</span>
              </button>
            </div>

            {/* Reset to Curated Sample */}
            <div className="pt-6 border-t border-[#E8DFC9] flex items-center justify-between">
              <div>
                <strong className="block text-xs uppercase tracking-wider text-[#141414]">
                  Restore Curated Studio Samples
                </strong>
                <span className="text-xs text-[#7A7265]">
                  Reverts the catalog to the initial sample collection of Kenyan luxury invitations and stationery.
                </span>
              </div>
              <button
                onClick={handleResetSample}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-red-300 text-red-700 hover:bg-red-50 text-xs uppercase tracking-wider font-semibold"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset to Sample</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Project Editor Modal */}
      <ProjectEditorModal
        isOpen={projectEditorOpen}
        onClose={() => setProjectEditorOpen(false)}
        onSave={(data) => {
          saveProject(data);
        }}
        projectToEdit={projectToEdit}
        categories={categories}
      />

      {/* Category Editor Modal */}
      <CategoryEditorModal
        isOpen={categoryEditorOpen}
        onClose={() => setCategoryEditorOpen(false)}
        onSave={(data) => {
          saveCategory(data);
        }}
        categoryToEdit={categoryToEdit}
        existingCount={categories.length}
      />
    </div>
  );
};
