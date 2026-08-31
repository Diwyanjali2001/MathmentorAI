import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-hot-toast";

import lessonService from "../../services/lessonService";

const LessonContentEditor = () => {
  const { lessonId, id } = useParams();

  // Route eka /lesson-content/:id wage nam id
  // /lesson-content/:lessonId wage nam lessonId
  const currentLessonId = lessonId || id;

  const [content, setContent] = useState("");
  const [contentId, setContentId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // =====================================================
  // LOAD EXISTING LESSON CONTENT
  // =====================================================

  useEffect(() => {
    const loadContent = async () => {
      try {
        setLoading(true);

        const data =
          await lessonService.getLessonContent(
            currentLessonId
          );

        /*
         * Backend response eka array ekak nam
         * first content eka gannawa.
         */
        const existingContent = Array.isArray(data)
          ? data[0]
          : data;

        if (existingContent) {
          setContentId(
            existingContent.id ??
              existingContent.contentId
          );

          setContent(
            existingContent.content ||
              existingContent.contentText ||
              existingContent.description ||
              ""
          );
        }
      } catch (error) {
        console.error(
          "Load Lesson Content Error:",
          error
        );

        toast.error(
          error.response?.data?.message ||
            error.response?.data?.error ||
            "Failed to load lesson content."
        );
      } finally {
        setLoading(false);
      }
    };

    if (currentLessonId) {
      loadContent();
    }
  }, [currentLessonId]);

  // =====================================================
  // SAVE CONTENT
  // =====================================================

  const handleSave = async () => {
    if (!content.trim()) {
      toast.error("Please enter lesson content.");
      return;
    }

    try {
      setSaving(true);

      const data = {
        lessonId: currentLessonId,
        content: content,
      };

      // Existing content thiyenawanam UPDATE
      if (contentId) {
        await lessonService.updateContent(
          contentId,
          data
        );

        toast.success(
          "Lesson content updated successfully."
        );
      }

      // Content nathnam CREATE
      else {
        const response =
          await lessonService.createContent(data);

        const newContentId =
          response?.id ??
          response?.contentId;

        if (newContentId) {
          setContentId(newContentId);
        }

        toast.success(
          "Lesson content created successfully."
        );
      }
    } catch (error) {
      console.error(
        "Save Lesson Content Error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to save lesson content."
      );
    } finally {
      setSaving(false);
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="p-6">

      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Lesson Content Editor
        </h1>

        <p className="mt-1 text-base-content/60">
          Add or update the educational content
          for this lesson.
        </p>
      </div>

      <div className="card border border-base-300 bg-base-100 shadow-sm">

        <div className="card-body">

          <label className="label">
            <span className="label-text font-semibold">
              Lesson Content
            </span>
          </label>

          <textarea
            value={content}
            onChange={(e) =>
              setContent(e.target.value)
            }
            className="textarea textarea-bordered min-h-64 w-full"
            placeholder="Enter lesson content..."
          />

          <div className="mt-4 flex justify-end">

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="btn btn-primary"
            >
              {saving ? (
                <>
                  <span className="loading loading-spinner loading-sm" />
                  Saving...
                </>
              ) : contentId ? (
                "Update Content"
              ) : (
                "Save Content"
              )}
            </button>

          </div>

        </div>
      </div>

    </div>
  );
};

export default LessonContentEditor;