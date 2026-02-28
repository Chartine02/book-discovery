import { useForm } from "react-hook-form";
import Button from "./ui/Button";
import type { BookFormProps, BookFormValues } from "../types/book";
import InputField from "./ui/InputField";

const inputClass =
  "border border-gray-300 rounded-lg px-3 py-2 text-sm text-primary focus:outline-none focus:ring-2 focus:ring-black/20 transition";

const BookForm = ({
  defaultValues,
  onSubmit,
  submitLabel = "Submit",
  isSubmitting = false,
}: BookFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookFormValues>({ defaultValues });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InputField label="Title" error={errors.title?.message}>
          <input
            {...register("title", { required: "Title is required" })}
            className={inputClass}
            placeholder="e.g. The Midnight Library"
          />
        </InputField>

        <InputField label="Author" error={errors.author?.message}>
          <input
            {...register("author", { required: "Author is required" })}
            className={inputClass}
            placeholder="e.g. Matt Haig"
          />
        </InputField>

        <InputField label="Genre" error={errors.genre?.message}>
          <input
            {...register("genre", { required: "Genre is required" })}
            className={inputClass}
            placeholder="e.g. Fiction"
          />
        </InputField>

        <InputField label="Published Date" error={errors.publishedAt?.message}>
          <input
            type="date"
            {...register("publishedAt", { required: "Date is required" })}
            className={inputClass}
          />
        </InputField>

        <InputField label="Rating (0 – 5)" error={errors.rating?.message}>
          <input
            type="number"
            step="0.1"
            min="0"
            max="5"
            {...register("rating", {
              required: "Rating is required",
              min: { value: 0, message: "Min 0" },
              max: { value: 5, message: "Max 5" },
              valueAsNumber: true,
            })}
            className={inputClass}
            placeholder="4.5"
          />
        </InputField>

        <InputField label="Review Count" error={errors.reviewCount?.message}>
          <input
            type="number"
            min="0"
            {...register("reviewCount", {
              required: "Review count is required",
              min: { value: 0, message: "Min 0" },
              valueAsNumber: true,
            })}
            className={inputClass}
            placeholder="0"
          />
        </InputField>
      </div>

      <InputField label="Cover URL" error={errors.coverUrl?.message}>
        <input
          {...register("coverUrl", { required: "Cover URL is required" })}
          className={inputClass}
          placeholder="https://..."
        />
      </InputField>

      <InputField label="Description" error={errors.description?.message}>
        <textarea
          {...register("description", { required: "Description is required" })}
          rows={4}
          className={`${inputClass} resize-none`}
          placeholder="Short description of the book…"
        />
      </InputField>

      <div className="flex justify-end pt-2">
        <Button
          type="submit"
          text={isSubmitting ? "Saving…" : submitLabel}
        />
      </div>
    </form>
  );
};

export default BookForm;
