import React, { useState, useEffect, useRef } from 'react';
import { X, Upload, Sparkles } from 'lucide-react';
import { Category } from '../../types';
import { optimizeImage } from '../../services/imageOptimizer';

interface CategoryEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (catData: Omit<Category, 'id' | 'slug'> & { id?: string }) => void;
  categoryToEdit?: Category | null;
  existingCount: number;
}

export const CategoryEditorModal: React.FC<CategoryEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  categoryToEdit,
  existingCount,
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [displayOrder, setDisplayOrder] = useState(1);
  const [published, setPublished] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (categoryToEdit) {
      setName(categoryToEdit.name);
      setDescription(categoryToEdit.description || '');
      setCoverImage(categoryToEdit.coverImage || '');
      setDisplayOrder(categoryToEdit.displayOrder || 1);
      setPublished(categoryToEdit.published ?? true);
    } else {
      setName('');
      setDescription('');
      setCoverImage('https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1200');
      setDisplayOrder(existingCount + 1);
      setPublished(true);
    }
  }, [categoryToEdit, existingCount, isOpen]);

  if (!isOpen) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const { dataUrl } = await optimizeImage(file, 1400, 1400, 0.82);
      setCoverImage(dataUrl);
    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      ...(categoryToEdit ? { id: categoryToEdit.id } : {}),
      name: name.trim(),
      description: description.trim(),
      coverImage: coverImage.trim() || 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1200',
      displayOrder: Number(displayOrder) || 1,
      published,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] border border-[#E8DFC9] w-full max-w-lg shadow-2xl p-6 sm:p-8 relative">
        <button onClick={onClose} className="absolute right-4 top-4 text-[#7A7265] hover:text-[#141414]">
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <span className="text-[10px] uppercase tracking-widest text-[#7A6335] font-semibold block">
            Category Architecture
          </span>
          <h2 className="font-serif text-2xl font-medium text-[#141414]">
            {categoryToEdit ? 'Edit Category' : 'Create New Portfolio Category'}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
              Category Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Wedding Boxes or Velvet Portfolios"
              className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
              Category Description
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Summary of products, invitations, or details in this category..."
              className="w-full bg-[#FAF8F5] border border-[#D9CEB8] p-3 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
            />
          </div>

          {/* Cover image */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
              Cover Image
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="url"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="Image URL or upload below..."
                className="flex-1 bg-[#FAF8F5] border border-[#D9CEB8] px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
              />
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="px-3 py-2 bg-[#141414] text-[#FAF8F5] text-xs font-semibold hover:bg-[#2C2C2C] flex items-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5 text-[#C5A869]" />
                <span>{uploading ? 'Compressing...' : 'Upload'}</span>
              </button>
            </div>

            {coverImage && (
              <div className="aspect-[16/9] w-full bg-black/5 overflow-hidden border border-[#D9CEB8]">
                <img
                  src={coverImage}
                  alt="Category Preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                Display Order
              </label>
              <input
                type="number"
                min={1}
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
                className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2 text-xs text-[#141414]"
              />
            </div>
            <div className="flex items-center pt-5">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#141414]">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="w-4 h-4 accent-[#141414]"
                />
                <span>Published</span>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E8DFC9] flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-[#D9CEB8] text-xs font-semibold uppercase text-[#5C5549]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#141414] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider hover:bg-[#2C2C2C]"
            >
              Save Category
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
