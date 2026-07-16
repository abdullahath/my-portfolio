import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Plus, Upload, X, Check, ArrowUpRight, FolderOpen } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>(PROJECTS);
  const [activeFilter, setActiveFilter] = useState<'all' | 'graphic' | 'photoshop'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // Custom project creation states
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'graphic' | 'photoshop'>('graphic');
  const [newDescription, setNewDescription] = useState('');
  const [newTags, setNewTags] = useState('');
  const [uploadedImageSrc, setUploadedImageSrc] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // File handling
  const handleFileChange = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setUploadedImageSrc(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFileChange(files[0]);
    }
  };

  const handleAddNewProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !uploadedImageSrc) return;

    const newProj: Project = {
      id: `custom-${Date.now()}`,
      title: newTitle,
      category: newCategory,
      imageUrl: uploadedImageSrc,
      description: newDescription || 'A custom-curated portfolio piece uploaded live to preview visual aesthetics.',
      tags: newTags ? newTags.split(',').map(t => t.trim()) : [newCategory === 'graphic' ? 'Graphic Design' : 'Photoshop'],
    };

    setProjects([newProj, ...projects]);
    
    // Reset states
    setNewTitle('');
    setNewDescription('');
    setNewTags('');
    setUploadedImageSrc(null);
    setShowUploadModal(false);
  };

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === 'all') return true;
    return p.category === activeFilter;
  });

  return (
    <section id="work" className="py-24 bg-obsidian-900 px-6 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs tracking-[0.2em] text-glint-neon uppercase font-bold">
                // Showcase
              </span>
            </div>
            <h3 className="font-display font-black text-3xl sm:text-4xl text-zinc-100 tracking-tight uppercase italic">
              SELECTED PORTFOLIO
            </h3>
            <div className="w-12 h-1 bg-glint-neon mt-4" />
          </div>

          {/* Controls: Filter & Upload */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Filter Buttons */}
            <div className="flex bg-obsidian-950 p-1 rounded-none border border-glint-neon/10">
              {(['all', 'graphic', 'photoshop'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-1.5 rounded-none font-mono text-[10px] tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    activeFilter === filter
                      ? 'bg-glint-neon text-black font-bold'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {filter === 'all' ? 'All' : filter === 'graphic' ? 'Graphic Design' : 'Photoshop'}
                </button>
              ))}
            </div>

            {/* Custom Upload Button */}
            <button
              onClick={() => setShowUploadModal(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-obsidian-950 hover:bg-glint-neon/10 border border-glint-neon/30 hover:border-glint-neon rounded-none font-mono text-[10px] tracking-wider text-glint-neon uppercase transition-all duration-300 cursor-pointer font-bold"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Project
            </button>
          </div>
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(project)}
                className="group relative aspect-[4/3] rounded-none bg-obsidian-950 border border-glint-neon/10 overflow-hidden cursor-pointer shadow-xl shadow-black/30 hover:border-glint-neon/30 transition-all duration-500"
              >
                {/* Images */}
                <div className="w-full h-full relative overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Glint Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-6" />

                  {/* Corner indicator */}
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-none bg-obsidian-950/95 border border-glint-neon/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                    <Eye className="w-4 h-4 text-glint-neon" />
                  </div>
                </div>

                {/* Always-on Bottom Badge (For elegant minimalism) */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-6 pt-12 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="font-mono text-[9px] tracking-widest text-glint-neon uppercase bg-glint-neon/10 border border-glint-neon/20 px-2.5 py-0.5 rounded-none font-bold">
                      {project.category === 'graphic' ? 'Graphic Design' : 'Photoshop'}
                    </span>
                  </div>
                  <h4 className="font-display font-bold text-lg text-zinc-100 group-hover:text-glint-neon transition-colors duration-300">
                    {project.title}
                  </h4>
                  <p className="font-sans text-xs text-zinc-400 font-light line-clamp-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-24 border border-dashed border-obsidian-800 rounded bg-obsidian-950/40">
            <FolderOpen className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
            <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest">No projects found in this category.</p>
          </div>
        )}

      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian-950/90 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-obsidian-900 border border-obsidian-800 rounded-lg max-w-4xl w-full overflow-hidden shadow-2xl shadow-black relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded bg-obsidian-950 border border-obsidian-800 flex items-center justify-center text-zinc-400 hover:text-glint-neon cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Visual Frame */}
                <div className="aspect-[4/3] md:aspect-auto md:h-[480px] bg-obsidian-950 relative overflow-hidden">
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Content Frame */}
                <div className="p-8 sm:p-10 flex flex-col justify-between h-full min-h-[380px] md:h-[480px]">
                  <div>
                    {/* Meta */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="font-mono text-[9px] tracking-widest text-glint-neon uppercase bg-glint-neon/10 border border-glint-neon/20 px-2 py-0.5 rounded font-semibold">
                        {selectedProject.category === 'graphic' ? 'Creative Graphic Design' : 'Premium Photoshop Editing'}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-zinc-100 mb-4 uppercase tracking-wide">
                      {selectedProject.title}
                    </h3>

                    {/* Description */}
                    <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-light">
                      {selectedProject.description}
                    </p>

                    {/* Tags */}
                    <div>
                      <p className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase mb-2 font-semibold">
                        Skills Applied
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded bg-obsidian-950 border border-obsidian-800 text-zinc-300 font-mono text-[9px] uppercase tracking-wider"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="border-t border-obsidian-800/80 pt-6 flex items-center justify-between mt-6">
                    <p className="font-mono text-[9px] text-zinc-500">
                      Crafted by Abdullah Ather
                    </p>
                    <a
                      href="#contact"
                      onClick={() => {
                        setSelectedProject(null);
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-glint-neon hover:underline uppercase font-bold"
                    >
                      Inquire About Project
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Custom Project Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian-950/90 backdrop-blur-md"
            onClick={() => setShowUploadModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-obsidian-900 border border-obsidian-800 rounded-lg max-w-lg w-full p-8 shadow-2xl shadow-black relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowUploadModal(false)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded bg-obsidian-950 border border-obsidian-800 flex items-center justify-center text-zinc-400 hover:text-glint-neon cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <h4 className="font-display font-bold text-xl text-zinc-100 mb-2 uppercase tracking-wide">
                ADD CUSTOM PORTFOLIO PIECE
              </h4>
              <p className="text-zinc-400 text-xs mb-6 leading-relaxed">
                Add your real-world creations dynamically in memory to preview how they look inside this design grid!
              </p>

              <form onSubmit={handleAddNewProject} className="space-y-5">
                {/* Title */}
                <div>
                  <label className="block font-mono text-[9px] tracking-widest text-zinc-500 uppercase mb-1.5 font-bold">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Modern Brand Brochure"
                    className="w-full px-3 py-2 bg-obsidian-950 border border-obsidian-800 rounded focus:border-glint-emerald/50 focus:outline-none text-sm text-zinc-200 font-sans"
                  />
                </div>

                {/* Category & Tags Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[9px] tracking-widest text-zinc-500 uppercase mb-1.5 font-bold">
                      Category
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as 'graphic' | 'photoshop')}
                      className="w-full px-3 py-2 bg-obsidian-950 border border-obsidian-800 rounded focus:border-glint-emerald/50 focus:outline-none text-sm text-zinc-300 font-mono"
                    >
                      <option value="graphic">Graphic Design</option>
                      <option value="photoshop">Photoshop Editing</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[9px] tracking-widest text-zinc-500 uppercase mb-1.5 font-bold">
                      Tags (Comma Separated)
                    </label>
                    <input
                      type="text"
                      value={newTags}
                      onChange={(e) => setNewTags(e.target.value)}
                      placeholder="e.g. Identity, Grid, Print"
                      className="w-full px-3 py-2 bg-obsidian-950 border border-obsidian-800 rounded focus:border-glint-emerald/50 focus:outline-none text-sm text-zinc-200 font-sans"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block font-mono text-[9px] tracking-widest text-zinc-500 uppercase mb-1.5 font-bold">
                    Project Description
                  </label>
                  <textarea
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    placeholder="Short summary of the work, layout rules, and tools used..."
                    rows={3}
                    className="w-full px-3 py-2 bg-obsidian-950 border border-obsidian-800 rounded focus:border-glint-emerald/50 focus:outline-none text-sm text-zinc-200 font-sans resize-none"
                  />
                </div>

                {/* Drag-and-Drop and Click-to-Select File Uploader Area */}
                <div>
                  <label className="block font-mono text-[9px] tracking-widest text-zinc-500 uppercase mb-1.5 font-bold">
                    Project Visual Asset *
                  </label>
                  
                  <div
                    onDragOver={onDragOver}
                    onDragLeave={onDragLeave}
                    onDrop={onDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${
                      isDragging
                        ? 'border-glint-neon bg-glint-neon/5'
                        : uploadedImageSrc
                        ? 'border-glint-emerald/30 bg-obsidian-950/40'
                        : 'border-obsidian-800 bg-obsidian-950 hover:border-glint-emerald/20'
                    }`}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={(e) => e.target.files && handleFileChange(e.target.files[0])}
                      accept="image/*"
                      className="hidden"
                    />

                    {uploadedImageSrc ? (
                      <div className="flex flex-col items-center">
                        <div className="w-24 h-16 rounded overflow-hidden mb-3 border border-obsidian-800">
                          <img src={uploadedImageSrc} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="flex items-center gap-1.5 text-glint-neon text-[10px] font-mono tracking-widest uppercase">
                          <Check className="w-3.5 h-3.5" />
                          File Selected
                        </div>
                        <p className="text-[10px] text-zinc-500 mt-1">Click or drag another to replace</p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center">
                        <Upload className="w-6 h-6 text-zinc-500 mb-2 group-hover:text-glint-neon transition-colors" />
                        <span className="font-mono text-[10px] tracking-wider text-zinc-300 uppercase font-semibold">
                          Drag & Drop or Click to Upload
                        </span>
                        <p className="text-[9px] text-zinc-500 mt-1 uppercase">Supports JPG, PNG, WEBP</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-obsidian-800/80">
                  <button
                    type="button"
                    onClick={() => setShowUploadModal(false)}
                    className="px-4 py-2 bg-transparent text-zinc-400 hover:text-zinc-200 font-mono text-[10px] uppercase tracking-wider cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!newTitle || !uploadedImageSrc}
                    className={`px-5 py-2.5 rounded font-mono text-[10px] uppercase tracking-widest font-bold flex items-center gap-1.5 cursor-pointer ${
                      newTitle && uploadedImageSrc
                        ? 'bg-glint-neon text-obsidian-950 shadow-[0_2px_15px_rgba(0,255,102,0.1)]'
                        : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                    }`}
                  >
                    Add to Portfolio
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
