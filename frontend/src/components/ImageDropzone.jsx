import { useRef, useState } from "react";

export default function ImageDropzone({ preview, onFileSelect, onClear, disabled }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    onFileSelect(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    if (disabled) return;
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div
      className={`dropzone ${dragging ? "dropzone--active" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => !disabled && !preview && inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => handleFile(e.target.files[0])}
      />

      {preview ? (
        <div className="preview-wrapper">
          <img src={preview} alt="Selected fish preview" className="preview-image" />
          <div className="preview-actions">
            <button
              type="button"
              className="btn btn-secondary"
              disabled={disabled}
              onClick={(e) => {
                e.stopPropagation();
                inputRef.current?.click();
              }}
            >
              Change Photo
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              disabled={disabled}
              onClick={(e) => {
                e.stopPropagation();
                onClear();
              }}
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div className="dropzone-placeholder">
          <p className="dropzone-title">Drag & drop a fish photo here</p>
          <p className="dropzone-subtitle">or click to browse (JPG, PNG, WEBP)</p>
        </div>
      )}
    </div>
  );
}