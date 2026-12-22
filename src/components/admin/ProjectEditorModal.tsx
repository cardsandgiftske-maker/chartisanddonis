import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Upload,
  Image as ImageIcon,
  Trash2,
  Star,
  ArrowUp,
  ArrowDown,
  Sparkles,
  Check,
  Plus,
  AlertCircle,
} from 'lucide-react';
import { Category, Project } from '../../types';
import { optimizeImage } from '../../services/imageOptimizer';

interface ProjectEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (projectData: Omit<Project, 'id' | 'slug' | 'createdAt' | 'updatedAt'> & { id?: string }) => void;
  projectToEdit?: Project | null;
  categories: Category[];
}

export const ProjectEditorModal: React.FC<ProjectEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  projectToEdit,
  categories,
}) => {
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [coverImage, setCoverImage] = useState('');
  const [materials, setMaterials] = useState('');
  const [finishing, setFinishing] = useState('');
  const [colorsInput, setColorsInput] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [customizationOptions, setCustomizationOptions] = useState('');
  const [theme, setTheme] = useState('');
  const [price, setPrice] = useState('');
  const [priceUnit, setPriceUnit] = useState('per piece');
  const [dimensions, setDimensions] = useState('');
  const [minimumOrder, setMinimumOrder] = useState('');
  const [featured, setFeatured] = useState(false);
  const [published, setPublished] = useState(true);

  const [imageUrlInput, setImageUrlInput] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (projectToEdit) {
      setTitle(projectToEdit.title);
      setCategoryId(projectToEdit.categoryId);
      setDescription(projectToEdit.description || '');
      setImages(projectToEdit.images || []);
      setCoverImage(projectToEdit.coverImage || projectToEdit.images[0] || '');
      setMaterials(projectToEdit.materials || '');
      setFinishing(projectToEdit.finishing || '');
      setColorsInput(projectToEdit.colors?.join(', ') || '');
      setTagsInput(projectToEdit.tags?.join(', ') || '');
      setCustomizationOptions(projectToEdit.customizationOptions || '');
      setTheme(projectToEdit.theme || '');
      setPrice(projectToEdit.price?.toString() || '');
      setPriceUnit(projectToEdit.priceUnit || 'per piece');
      setDimensions(projectToEdit.dimensions || '');
      setMinimumOrder(projectToEdit.minimumOrder?.toString() || '');
      setFeatured(projectToEdit.featured ?? false);
      setPublished(projectToEdit.published ?? true);
    } else {
      // Defaults for new
      setTitle('');
      setCategoryId(categories[0]?.id || '');
      setDescription('');
      setImages([]);
      setCoverImage('');
      setMaterials('');
      setFinishing('');
      setColorsInput('');
      setTagsInput('');
      setCustomizationOptions('');
      setTheme('');
      setPrice('');
      setPriceUnit('per piece');
      setDimensions('');
      setMinimumOrder('');
      setFeatured(false);
      setPublished(true);
    }
    setUploadMessage('');
  }, [projectToEdit, categories, isOpen]);

  if (!isOpen) return null;

  // Handle local file uploads with automatic client-side canvas compression
  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setUploadMessage(`Compressing & optimizing ${files.length} photo(s)...`);

    try {
      const newImages: string[] = [];
      let totalSavedBytes = 0;

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const { dataUrl, originalSize, compressedSize } = await optimizeImage(file, 1600, 1600, 0.82);
        newImages.push(dataUrl);
        totalSavedBytes += Math.max(0, originalSize - compressedSize);
      }

      const updated = [...images, ...newImages];
      setImages(updated);
      if (!coverImage && updated.length > 0) {
        setCoverImage(updated[0]);
      }

      const savedKb = Math.round(totalSavedBytes / 1024);
      setUploadMessage(`Added ${newImages.length} image(s) (Optimized ${savedKb > 0 ? `~${savedKb}KB saved` : 'efficiently'})`);
      setTimeout(() => setUploadMessage(''), 4000);
    } catch (err) {
      console.error(err);
      setUploadMessage('Error compressing images. Please try again.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAddUrlImage = () => {
    if (!imageUrlInput.trim()) return;
    const url = imageUrlInput.trim();
    const updated = [...images, url];
    setImages(updated);
    if (!coverImage) setCoverImage(url);
    setImageUrlInput('');
  };

  const handleRemoveImage = (index: number) => {
    const targetUrl = images[index];
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
    if (coverImage === targetUrl) {
      setCoverImage(updated[0] || '');
    }
  };

  const handleMoveImage = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= images.length) return;
    const updated = [...images];
    const item = updated.splice(fromIndex, 1)[0];
    updated.splice(toIndex, 0, item);
    setImages(updated);
  };

  const handleSetCover = (url: string) => {
    setCoverImage(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !categoryId) return;

    const colors = colorsInput
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);

    const finalCover = coverImage || images[0] || 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1200';

    onSave({
      ...(projectToEdit ? { id: projectToEdit.id } : {}),
      title: title.trim(),
      categoryId,
      description: description.trim(),
      images: images.length > 0 ? images : [finalCover],
      coverImage: finalCover,
      materials: materials.trim(),
      finishing: finishing.trim(),
      colors,
      tags,
      customizationOptions: customizationOptions.trim(),
      theme: theme.trim(),
      price: price.trim() ? Number(price) : undefined,
      priceUnit,
      dimensions: dimensions.trim(),
      minimumOrder: minimumOrder.trim() ? Number(minimumOrder) : undefined,
      featured,
      published,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] border border-[#E8DFC9] w-full max-w-4xl shadow-2xl my-auto overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#E8DFC9] flex items-center justify-between bg-[#FAF8F5] sticky top-0 z-10">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#7A6335] font-semibold block">
              Atelier Portfolio Management
            </span>
            <h2 className="font-serif text-2xl font-medium text-[#141414]">
              {projectToEdit ? 'Edit Project / Creation' : 'Add New Portfolio Project'}
            </h2>
          </div>
          <button onClick={onClose} className="p-1 text-[#7A7265] hover:text-[#141414]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* Primary details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                Project / Product Name *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Jacinta & Maurice Wedding Invitation"
                className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                Category *
              </label>
              <select
                required
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
              Description / Story
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the aesthetic, invitation suite elements, materials, and occasion..."
              className="w-full bg-[#FAF8F5] border border-[#D9CEB8] p-3 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border border-[#E8DFC9] p-4">
            <div><label className="block text-xs uppercase tracking-wider font-semibold mb-1">Starting price (KSh)</label><input type="number" min="0" value={price} onChange={e=>setPrice(e.target.value)} placeholder="e.g. 250" className="w-full border border-[#D9CEB8] p-2 text-sm bg-white"/></div>
            <div><label className="block text-xs uppercase tracking-wider font-semibold mb-1">Price unit</label><select value={priceUnit} onChange={e=>setPriceUnit(e.target.value)} className="w-full border border-[#D9CEB8] p-2 text-sm bg-white"><option>per piece</option><option>per set</option><option>per box</option><option>starting from</option></select></div>
            <div><label className="block text-xs uppercase tracking-wider font-semibold mb-1">Dimensions</label><input value={dimensions} onChange={e=>setDimensions(e.target.value)} placeholder="e.g. 14 × 20 cm" className="w-full border border-[#D9CEB8] p-2 text-sm bg-white"/></div>
            <div><label className="block text-xs uppercase tracking-wider font-semibold mb-1">Minimum order</label><input type="number" min="1" value={minimumOrder} onChange={e=>setMinimumOrder(e.target.value)} placeholder="e.g. 50" className="w-full border border-[#D9CEB8] p-2 text-sm bg-white"/></div>
          </div>

          {/* Section 6: Image Management with Multi-photo, Compression & Cover Selector */}
          <div className="border border-[#E8DFC9] bg-[#F5F2EB]/50 p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-[#141414] block">
                  Project Photography (Multiple Photos Allowed)
                </span>
                <span className="text-[11px] text-[#7A7265]">
                  Photos are automatically compressed client-side to preserve fast page loading. Reorder photos or set a cover image below.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleFilesSelected}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#141414] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider hover:bg-[#2C2C2C] transition-colors disabled:opacity-50"
                >
                  <Upload className="w-3.5 h-3.5 text-[#C5A869]" />
                  <span>{uploading ? 'Processing...' : 'Upload Photos'}</span>
                </button>
              </div>
            </div>

            {/* Quick URL input */}
            <div className="flex items-center gap-2 pt-2 border-t border-[#E8DFC9]/70">
              <input
                type="url"
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                placeholder="Or paste an image URL directly..."
                className="flex-1 bg-[#FAF8F5] border border-[#D9CEB8] px-3 py-1.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
              />
              <button
                type="button"
                onClick={handleAddUrlImage}
                className="px-3 py-1.5 bg-[#FAF8F5] border border-[#7A6335] text-[#141414] text-xs font-medium hover:bg-[#EFE8D8]"
              >
                Add URL
              </button>
            </div>

            {uploadMessage && (
              <div className="p-2.5 bg-[#EFE8D8] text-[#7A6335] text-xs flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{uploadMessage}</span>
              </div>
            )}

            {/* Thumbnail Gallery & Management Strip */}
            {images.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 pt-2">
                {images.map((imgUrl, idx) => {
                  const isCover = coverImage === imgUrl || (!coverImage && idx === 0);
                  return (
                    <div
                      key={idx}
                      className={`relative group aspect-[4/3] bg-black/5 border-2 overflow-hidden ${
                        isCover ? 'border-[#C5A869] ring-2 ring-[#C5A869]/30' : 'border-[#D9CEB8]'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`Photo ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />

                      {/* Cover Badge */}
                      {isCover && (
                        <span className="absolute top-1 left-1 bg-[#141414] text-[#C5A869] text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 z-10">
                          Cover
                        </span>
                      )}

                      {/* Hover controls */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-1.5 text-white">
                        <div className="flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => handleSetCover(imgUrl)}
                            title="Set as cover image"
                            className={`p-1 rounded ${
                              isCover ? 'text-[#C5A869]' : 'text-white/80 hover:text-white'
                            }`}
                          >
                            <Star className="w-3.5 h-3.5 fill-current" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(idx)}
                            title="Delete photo"
                            className="p-1 text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Reorder arrows */}
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleMoveImage(idx, idx - 1)}
                            className="p-1 bg-black/40 hover:bg-black/80 disabled:opacity-30 rounded"
                            title="Move earlier"
                          >
                            <ArrowUp className="w-3 h-3 rotate-[-90deg]" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === images.length - 1}
                            onClick={() => handleMoveImage(idx, idx + 1)}
                            className="p-1 bg-black/40 hover:bg-black/80 disabled:opacity-30 rounded"
                            title="Move later"
                          >
                            <ArrowDown className="w-3 h-3 rotate-[-90deg]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-6 border border-dashed border-[#D9CEB8] text-xs text-[#7A7265]">
                <ImageIcon className="w-6 h-6 mx-auto text-[#C5A869] mb-1 opacity-60" />
                <span>No photos added yet. Upload client photos (Front, Back, Envelope, Close-up, Lifestyle).</span>
              </div>
            )}
          </div>

          {/* Specifications */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                Materials
              </label>
              <input
                type="text"
                value={materials}
                onChange={(e) => setMaterials(e.target.value)}
                placeholder="e.g. 3mm Frosted Cast Acrylic, 400gsm Velvet Envelope"
                className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                Finishing &amp; Techniques
              </label>
              <input
                type="text"
                value={finishing}
                onChange={(e) => setFinishing(e.target.value)}
                placeholder="e.g. Champagne Gold Hot Foil, Hand-Deckled Edges"
                className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                Colours / Palette (Comma separated)
              </label>
              <input
                type="text"
                value={colorsInput}
                onChange={(e) => setColorsInput(e.target.value)}
                placeholder="e.g. Emerald Green, Champagne Gold, Ivory"
                className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                Tags (Comma separated)
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="e.g. acrylic, foil, emerald, luxury, invitation"
                className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                Customization Options
              </label>
              <input
                type="text"
                value={customizationOptions}
                onChange={(e) => setCustomizationOptions(e.target.value)}
                placeholder="e.g. Custom wax seals, personalized guest names..."
                className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                Theme
              </label>
              <input
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder="e.g. Regal Forest Romance"
                className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="pt-3 border-t border-[#E8DFC9] flex flex-wrap items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#141414]">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 accent-[#C5A869]"
              />
              <span>Show in Homepage &ldquo;Featured Creations&rdquo;</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#141414]">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="w-4 h-4 accent-[#141414]"
              />
              <span>Published (Visible to public visitors)</span>
            </label>
          </div>

          {/* Action Footer */}
          <div className="pt-6 border-t border-[#E8DFC9] flex items-center justify-end gap-3 sticky bottom-0 bg-[#FAF8F5]">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-[#D9CEB8] text-xs uppercase tracking-wider font-semibold text-[#5C5549] hover:bg-[#EFECE6]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-wider font-semibold hover:bg-[#2C2C2C] shadow-sm"
            >
              {projectToEdit ? 'Save Project Changes' : 'Publish Project to Portfolio'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
