import { useState } from 'react';
import type { PostStatus } from '../types';

interface CreatePostInput {
  title: string;
  content: string;
  tags: string[];
  status: PostStatus;
  authorId: string;
}

interface CreatePostFormProps {
  onSubmit: (options: { variables: { input: CreatePostInput } }) => void;
  onCancel: () => void;
}

function CreatePostForm({ onSubmit, onCancel }: CreatePostFormProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [status, setStatus] = useState<PostStatus>('DRAFT');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const tagsArray = tags
      .split(',')
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);

    onSubmit({
      variables: {
        input: {
          title,
          content,
          tags: tagsArray,
          status,
          authorId: '1',
        },
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Create New Post</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="input"
            placeholder="Enter post title..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            className="textarea"
            rows={5}
            placeholder="Write your content..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Tags (comma-separated)
          </label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="input"
            placeholder="graphql, react, tutorial"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as PostStatus)}
            className="input"
          >
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button type="submit" className="btn-primary">
          Create Post
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
}

export default CreatePostForm;
