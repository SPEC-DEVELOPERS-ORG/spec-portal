import { useRef, useState } from "react";
import { FileText, Link2, Upload, X } from "lucide-react";
import Button from "../../components/common/Button";
import Card from "../../components/Card";
import SimpleForm from "../../components/common/SimpleForm";
import "./materials.css";

const FILE_TYPES = {
  pdf: "PDF document",
  doc: "Word document",
  docx: "Word document",
  ppt: "PowerPoint presentation",
  pptx: "PowerPoint presentation",
  xls: "Excel spreadsheet",
  xlsx: "Excel spreadsheet",
  zip: "ZIP archive",
  png: "PNG image",
  jpg: "JPEG image",
  jpeg: "JPEG image",
  txt: "Text document",
  rtf: "Rich text document",
  csv: "CSV spreadsheet",
  md: "Markdown document",
  ipynb: "Jupyter notebook",
  odt: "OpenDocument text",
  ods: "OpenDocument spreadsheet",
  odp: "OpenDocument presentation",
  "7z": "7-Zip archive",
};

const ACCEPTED_FILES = Object.keys(FILE_TYPES).map((extension) => `.${extension}`).join(",");

function fileExtension(fileName) {
  const lastDot = fileName.lastIndexOf(".");
  return lastDot < 0 ? "" : fileName.slice(lastDot + 1).toLowerCase();
}

function formatSize(bytes) {
  if (!bytes) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const unitIndex = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const size = bytes / 1024 ** unitIndex;
  return `${size >= 10 || unitIndex === 0 ? size.toFixed(0) : size.toFixed(1)} ${units[unitIndex]}`;
}

function FileUploadPanel() {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  function selectFile(candidate) {
    setFile(null);
    setError("");
    if (!candidate) return;

    const extension = fileExtension(candidate.name);
    if (!FILE_TYPES[extension]) {
      setError("Choose a supported learning material file type.");
      return;
    }

    setFile(candidate);
  }

  function handleInputChange(event) {
    selectFile(event.target.files?.[0]);
    event.target.value = "";
  }

  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);
    selectFile(event.dataTransfer.files?.[0]);
  }

  function clearFile() {
    setFile(null);
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  }

  const extension = file ? fileExtension(file.name) : "";

  return (
    <Card>
      <div
        className={`material-dropzone${dragging ? " is-dragging" : ""}`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false);
        }}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          id="material-file-input"
          className="material-file-input"
          type="file"
          accept={ACCEPTED_FILES}
          onChange={handleInputChange}
          aria-label="Choose a learning material file"
        />
        <Upload size={25} strokeWidth={1.8} aria-hidden="true" />
        <p>Drag a file here, or <label htmlFor="material-file-input">browse files</label></p>
        <span className="material-file-types">
          PDF, Word, PowerPoint, Excel, ZIP, images, text and notebook files
        </span>
      </div>

      {error && <p className="error material-file-error" role="alert">{error}</p>}

      {file && (
        <div className="material-selected-file">
          <FileText size={21} aria-hidden="true" />
          <div className="material-file-info">
            <strong title={file.name}>{file.name}</strong>
            <span>{FILE_TYPES[extension]} · {formatSize(file.size)}</span>
          </div>
          <label className="material-replace" htmlFor="material-file-input">Replace</label>
          <button
            type="button"
            className="material-remove"
            onClick={clearFile}
            aria-label={`Remove ${file.name}`}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="material-upload-actions">
        <Button type="button" disabled aria-describedby="material-upload-note">
          Upload File
        </Button>
        <p id="material-upload-note" className="muted" role="status">
          File uploads are not connected to the shared backend yet. Selecting a file does not send or save it.
        </p>
      </div>
    </Card>
  );
}

export default function MaterialShareForm({ fields, onAddLink, submitLabel, successText }) {
  const [mode, setMode] = useState("link");

  return (
    <section className="material-share-form" aria-label="Share a learning material">
      <div className="material-share-modes" role="group" aria-label="Choose how to share a material">
        <button
          type="button"
          className={mode === "link" ? "is-active" : ""}
          aria-pressed={mode === "link"}
          onClick={() => setMode("link")}
        >
          <Link2 size={17} aria-hidden="true" />
          Add Link
        </button>
        <button
          type="button"
          className={mode === "file" ? "is-active" : ""}
          aria-pressed={mode === "file"}
          onClick={() => setMode("file")}
        >
          <Upload size={17} aria-hidden="true" />
          Upload File
        </button>
      </div>

      {mode === "link" ? (
        <SimpleForm
          fields={fields}
          onSubmit={onAddLink}
          submitLabel={submitLabel}
          successText={successText}
        />
      ) : (
        <FileUploadPanel />
      )}
    </section>
  );
}
