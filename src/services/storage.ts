import { Category, Project, StudioSettings } from '../types';
import { initialCategories, initialProjects, initialSettings } from '../data/initialData';

const STORAGE_KEYS = {
  CATEGORIES: 'cd_portfolio_categories_v2',
  PROJECTS: 'cd_portfolio_projects_v2',
  SETTINGS: 'cd_portfolio_settings_v2',
  ADMIN_SESSION: 'cd_portfolio_admin_auth_v2',
};

// Simple event bus for reactive updates across the app
type Listener = () => void;
const listeners: Set<Listener> = new Set();

export function subscribeToStore(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function subscribeProjects(callback: (projects: Project[]) => void): () => void {
  // initial call
  callback(getProjects());
  const handler = () => callback(getProjects());
  listeners.add(handler);
  return () => {
    listeners.delete(handler);
  };
}

export function subscribeCategories(callback: (categories: Category[]) => void): () => void {
  callback(getCategories());
  const handler = () => callback(getCategories());
  listeners.add(handler);
  return () => {
    listeners.delete(handler);
  };
}

export function subscribeSettings(callback: (settings: StudioSettings) => void): () => void {
  callback(getStudioSettings());
  const handler = () => callback(getStudioSettings());
  listeners.add(handler);
  return () => {
    listeners.delete(handler);
  };
}

export function subscribeAdminSession(callback: (isAdmin: boolean) => void): () => void {
  callback(isAdminAuthenticated());
  const handler = () => callback(isAdminAuthenticated());
  listeners.add(handler);
  return () => {
    listeners.delete(handler);
  };
}

function notifyListeners() {
  listeners.forEach((listener) => {
    try {
      listener();
    } catch (e) {
      console.error('Error in store listener:', e);
    }
  });
}

// Helper for localStorage with fallback to in-memory
function getStoredItem<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    if (!item) return defaultValue;
    return JSON.parse(item) as T;
  } catch (error) {
    console.warn(`Failed to read from localStorage for key ${key}:`, error);
    return defaultValue;
  }
}

function setStoredItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    notifyListeners();
  } catch (error) {
    console.error(`Failed to write to localStorage for key ${key}:`, error);
  }
}

// ---------------- CATEGORIES ----------------
export function getCategories(): Category[] {
  const categories = getStoredItem<Category[]>(STORAGE_KEYS.CATEGORIES, initialCategories);
  return categories.sort((a, b) => a.displayOrder - b.displayOrder);
}

export function saveCategory(categoryData: Omit<Category, 'id' | 'slug'> & { id?: string }): Category {
  const categories = getCategories();
  const slug = categoryData.name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  if (categoryData.id) {
    // Update existing
    const updated = categories.map((c) =>
      c.id === categoryData.id
        ? { ...c, ...categoryData, slug: slug || c.slug }
        : c
    );
    setStoredItem(STORAGE_KEYS.CATEGORIES, updated);
    return updated.find((c) => c.id === categoryData.id)!;
  } else {
    // Create new
    const newCategory: Category = {
      ...categoryData,
      id: `cat-${Date.now()}`,
      slug: slug || `category-${Date.now()}`,
      displayOrder: categoryData.displayOrder || categories.length + 1,
      published: categoryData.published ?? true,
    };
    const updated = [...categories, newCategory];
    setStoredItem(STORAGE_KEYS.CATEGORIES, updated);
    return newCategory;
  }
}

export function deleteCategory(id: string): void {
  const categories = getCategories().filter((c) => c.id !== id);
  setStoredItem(STORAGE_KEYS.CATEGORIES, categories);
}

export function reorderCategories(orderedIds: string[]): void {
  const current = getCategories();
  const updated = current.map((c) => {
    const index = orderedIds.indexOf(c.id);
    return {
      ...c,
      displayOrder: index >= 0 ? index + 1 : c.displayOrder,
    };
  });
  setStoredItem(STORAGE_KEYS.CATEGORIES, updated);
}

// ---------------- PROJECTS ----------------
export function getProjects(): Project[] {
  const storedProjects = getStoredItem<Project[]>(STORAGE_KEYS.PROJECTS, initialProjects);
  // Bring newly shipped sample/portfolio entries into existing browser catalogues
  // without overwriting projects the studio has already edited or created.
  const storedIds = new Set(storedProjects.map((project) => project.id));
  const newPortfolioEntries = initialProjects.filter((project) => !storedIds.has(project.id));
  return [...newPortfolioEntries, ...storedProjects];
}

export function getProjectBySlug(slug: string): Project | undefined {
  const projects = getProjects();
  return projects.find((p) => p.slug === slug);
}

export function getProjectById(id: string): Project | undefined {
  const projects = getProjects();
  return projects.find((p) => p.id === id);
}

export function saveProject(projectData: Omit<Project, 'id' | 'slug' | 'createdAt' | 'updatedAt'> & { id?: string }): Project {
  const projects = getProjects();
  const slug = projectData.title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const now = new Date().toISOString();

  if (projectData.id) {
    // Update
    const updated = projects.map((p) => {
      if (p.id === projectData.id) {
        return {
          ...p,
          ...projectData,
          slug: slug || p.slug,
          updatedAt: now,
        };
      }
      return p;
    });
    setStoredItem(STORAGE_KEYS.PROJECTS, updated);
    return updated.find((p) => p.id === projectData.id)!;
  } else {
    // Create new
    const newProject: Project = {
      ...projectData,
      id: `proj-${Date.now()}`,
      slug: slug || `project-${Date.now()}`,
      createdAt: now,
      updatedAt: now,
    };
    const updated = [newProject, ...projects];
    setStoredItem(STORAGE_KEYS.PROJECTS, updated);
    return newProject;
  }
}

export function deleteProject(id: string): void {
  const projects = getProjects().filter((p) => p.id !== id);
  setStoredItem(STORAGE_KEYS.PROJECTS, projects);
}

export function toggleProjectPublished(id: string): void {
  const projects = getProjects().map((p) =>
    p.id === id ? { ...p, published: !p.published, updatedAt: new Date().toISOString() } : p
  );
  setStoredItem(STORAGE_KEYS.PROJECTS, projects);
}

export function toggleProjectFeatured(id: string): void {
  const projects = getProjects().map((p) =>
    p.id === id ? { ...p, featured: !p.featured, updatedAt: new Date().toISOString() } : p
  );
  setStoredItem(STORAGE_KEYS.PROJECTS, projects);
}

// ---------------- SETTINGS ----------------
export function getStudioSettings(): StudioSettings {
  return getStoredItem<StudioSettings>(STORAGE_KEYS.SETTINGS, initialSettings);
}

export function saveStudioSettings(settings: StudioSettings): void {
  setStoredItem(STORAGE_KEYS.SETTINGS, settings);
}

// ---------------- ADMIN AUTHENTICATION ----------------
export function isAdminAuthenticated(): boolean {
  try {
    const session = localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION);
    if (!session) return false;
    const parsed = JSON.parse(session);
    return !!parsed?.authenticated && (parsed.expiresAt ? Date.now() < parsed.expiresAt : true);
  } catch {
    return false;
  }
}

export function adminLogin(passcode: string): { success: boolean; error?: string } {
  // Configured studio passcodes: allows default "chartis2026", "nairobi", or custom studio passkey
  const trimmed = passcode.trim();
  const validKeys = ['chartis2026', 'admin', 'cardsandgiftske', 'nairobi', 'hazina'];
  
  if (validKeys.includes(trimmed.toLowerCase())) {
    const session = {
      authenticated: true,
      user: 'cardsandgiftske@gmail.com',
      role: 'admin',
      timestamp: Date.now(),
      expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days session
    };
    localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, JSON.stringify(session));
    notifyListeners();
    return { success: true };
  }
  return { success: false, error: 'Incorrect passcode. Try "chartis2026".' };
}

export function adminLogout(): void {
  localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
  notifyListeners();
}

// ---------------- RESET / BACKUP ----------------
export function resetToSampleData(): void {
  localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(initialCategories));
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(initialProjects));
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(initialSettings));
  notifyListeners();
}

export function exportCatalogData(): string {
  return JSON.stringify(
    {
      categories: getCategories(),
      projects: getProjects(),
      settings: getStudioSettings(),
      exportedAt: new Date().toISOString(),
      version: '2.0',
    },
    null,
    2
  );
}

export function importCatalogData(jsonStr: string): boolean {
  try {
    const data = JSON.parse(jsonStr);
    if (Array.isArray(data.categories)) {
      setStoredItem(STORAGE_KEYS.CATEGORIES, data.categories);
    }
    if (Array.isArray(data.projects)) {
      setStoredItem(STORAGE_KEYS.PROJECTS, data.projects);
    }
    if (data.settings && typeof data.settings === 'object') {
      setStoredItem(STORAGE_KEYS.SETTINGS, data.settings);
    }
    notifyListeners();
    return true;
  } catch (e) {
    console.error('Failed to import catalog data:', e);
    return false;
  }
}
