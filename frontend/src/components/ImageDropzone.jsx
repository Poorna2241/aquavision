import React, { useRef, useState } from "react";
import Icon from "./Icon";

export default function ImageDropzone({ preview, file, onFileSelect, onClear, disabled }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [fileError, setFileError] = useState("");
  const dragDepth = useRef(0);

  const handleFile = (selected) => {
    if (disabled || !selected) return;
    if (!selected.type.startsWith("image/")) {
      setFileError("Please select an image file, such as JPG, PNG or WEBP.");
      return;
    }
    setFileError("");
    onFileSelect(selected);
  };

  const openPicker = () => {
    if (!disabled) inputRef.current?.click();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    dragDepth.current = 0;
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div className="upload-area">
      <input ref={inputRef} type="file" accept="image/*" hidden disabled={disabled}
        onChange={(e) => { handleFile(e.target.files[0]); e.target.value = ""; }}/>
      <div className={`dropzone ${dragging ? "dropzone--active" : ""} ${preview ? "dropzone--preview" : ""}`}
        onDragEnter={(e) => {e.preventDefault(); dragDepth.current++; if (!disabled) setDragging(true);}}
        onDragOver={(e) => {e.preventDefault(); if (!disabled) e.dataTransfer.dropEffect = "copy";}}
        onDragLeave={(e) => {e.preventDefault(); dragDepth.current = Math.max(0, dragDepth.current - 1); if (!dragDepth.current) setDragging(false);}}
        onDrop={handleDrop}>
        {preview ? (
          <div className="preview-wrapper">
            <div className="preview-image-wrap">
              <img src={preview} alt="Selected fish" className="preview-image"/>
              <span className="preview-tag"><Icon name="check" size={14}/> Image selected</span>
            </div>
            <div className="preview-file">
              <span className="file-icon"><Icon name="image" size={20}/></span>
              <div className="file-meta"><strong>{file?.name || "Fish photo"}</strong><small>{file ? (file.size >= 1048576 ? `${(file.size / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(file.size / 1024))} KB`) : ""}</small></div>
              <button type="button" aria-label="Remove photo" title="Remove photo" className="icon-button" disabled={disabled} onClick={() => {setFileError(""); onClear();}}><Icon name="x" size={18}/></button>
            </div>
            <button type="button" className="btn btn-secondary change-button" disabled={disabled} onClick={openPicker}><Icon name="refresh" size={17}/> Change photo</button>
          </div>
        ) : (
          <div className="dropzone-placeholder">
            <div className="upload-symbol"><Icon name="upload" size={30}/></div>
            <p className="dropzone-title">{dragging ? "Drop your fish photo" : "Drag and drop your fish photo"}</p>
            <p className="dropzone-subtitle">or select a file from your device</p>
            <button type="button" className="btn btn-secondary browse-button" onClick={openPicker} disabled={disabled}>Browse files <Icon name="arrow" size={16}/></button>
            <span className="file-types">JPG, PNG, WEBP</span>
          </div>
        )}
      </div>
      {fileError && <p className="file-error" role="alert"><Icon name="warning" size={16}/> {fileError}</p>}
    </div>
  );
}
