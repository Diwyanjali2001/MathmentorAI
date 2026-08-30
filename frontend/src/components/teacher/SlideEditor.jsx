import { useState } from "react";
import Input from "../common/Input";
import Button from "../common/Button";

const SlideEditor = ({
  slide = {},
  onSave,
  onDelete,
}) => {
  const [title, setTitle] = useState(slide.title || "");
  const [content, setContent] = useState(slide.content || "");
  const [image, setImage] = useState(slide.image || "");

  const handleSave = () => {
    onSave?.({
      ...slide,
      title,
      content,
      image,
    });
  };

  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">

      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-bold">
          Slide Editor
        </h2>

        {onDelete && (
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

        <Button onClick={handleSave}>
          Save Slide
        </Button>

      </div>
    </div>
  );
};

export default SlideEditor;