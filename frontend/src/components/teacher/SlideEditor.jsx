import { useState } from "react";
import Input from "../common/Input";
import Button from "../common/Button";

const SlideEditor = ({
  slide = {},
  onSave,
  onDelete,
  loading = false,
}) => {
  const [title, setTitle] = useState(slide.title || "");
  const [content, setContent] = useState(slide.content || "");
  const [image, setImage] = useState(slide.image || "");

  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      return;
    }

    onSave?.({
      ...slide,
      title: title.trim(),
      content: content.trim(),
      image: image.trim(),
    });
  };

  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">

      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">
            Slide Editor
          </h2>

          <p className="text-sm text-base-content/60">
            Add content and image for this lesson slide.
          </p>
        </div>

        {onDelete && slide.id && (
          <button
            type="button"
            onClick={() => onDelete(slide.id)}
            className="btn btn-sm btn-error btn-outline"
          >
            Delete
          </button>
        )}
      </div>

      <div className="space-y-4">

        <Input
          label="Slide Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter slide title"
        />

        <Input
          label="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Enter image URL"
        />

        <div>
          <label className="label">
            <span className="label-text font-medium">
              Slide Content
            </span>
          </label>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Enter slide content..."
            className="textarea textarea-bordered min-h-48 w-full"
          />
        </div>

        <div className="flex justify-end">
          <Button
            onClick={handleSave}
            loading={loading}
          >
            {slide.id ? "Update Slide" : "Save Slide"}
          </Button>
        </div>

      </div>
    </div>
  );
};

export default SlideEditor;