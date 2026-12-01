import Blog from '../models/Blog.js';
import { generateSlug } from '../utils/generateSlug.js';

export const getBlogs = async (req, res) => {
  try { res.json(await Blog.find(req.user ? {} : { status: 'published' }).populate('author', 'name').sort({ publishedAt: -1, createdAt: -1 })); }
  catch (err) { res.status(500).json({ message: err.message }); }
};
export const getBlogBySlug = async (req, res) => {
  try {
    const b = await Blog.findOne({ slug: req.params.slug, status: 'published' }).populate('author', 'name');
    if (!b) return res.status(404).json({ message: 'Blog not found' });
    res.json(b);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
export const createBlog = async (req, res) => {
  try { res.status(201).json(await Blog.create({ ...req.body, slug: req.body.slug || generateSlug(req.body.title), author: req.user._id })); }
  catch (err) { res.status(400).json({ message: err.message }); }
};
export const updateBlog = async (req, res) => {
  try {
    const b = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!b) return res.status(404).json({ message: 'Blog not found' });
    res.json(b);
  } catch (err) { res.status(400).json({ message: err.message }); }
};
export const deleteBlog = async (req, res) => {
  try { await Blog.findByIdAndDelete(req.params.id); res.json({ message: 'Blog deleted' }); }
  catch (err) { res.status(500).json({ message: err.message }); }
};
