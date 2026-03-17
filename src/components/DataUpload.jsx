import React, { useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import { UploadCloud, FileType, CheckCircle, AlertCircle, X, Server } from 'lucide-react';
import './DataUpload.css';

// Configure PDF.js Worker properly to avoid hanging
try {
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
} catch (e) {
    console.warn("PDF Worker setup failed", e);
}
import './DataUpload.css';

const DataUpload = () => {
    const [dragActive, setDragActive] = useState(false);
    const [files, setFiles] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFiles(Array.from(e.dataTransfer.files));
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFiles(Array.from(e.target.files));
        }
    };

    const handleFiles = (newFiles) => {
        const fileObjects = newFiles.map(file => ({
            file,
            id: Math.random().toString(36).substr(2, 9),
            status: 'pending' // pending, uploading, complete, error
        }));
        setFiles(prev => [...prev, ...fileObjects]);
    };

    const removeFile = (id) => {
        setFiles(files.filter(f => f.id !== id));
    };

    const extractTextFromPDF = async (file) => {
        try {
            const arrayBuffer = await file.arrayBuffer();
            const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
            let fullText = '';

            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                const pageText = textContent.items.map(item => item.str).join(' ');
                fullText += pageText + ' \n';
            }

            return fullText;
        } catch (error) {
            console.error('Error extracting text from PDF:', error);
            return '';
        }
    };

    const processUploads = async () => {
        if (files.length === 0) return;

        setUploading(true);
        setProgress(10);

        const updatedFiles = files.map(f => ({ ...f, status: 'uploading' }));
        setFiles(updatedFiles);

        let allExtractedText = '';

        for (let i = 0; i < files.length; i++) {
            const fileObj = files[i];
            try {
                if (fileObj.file.type === 'application/pdf') {
                    const text = await extractTextFromPDF(fileObj.file);
                    allExtractedText += `\n--- SOURCE: ${fileObj.file.name} ---\n${text || 'Failed to extract text from this PDF. It may be scanned or encrypted.'}\n`;
                } else {
                    const text = await fileObj.file.text();
                    allExtractedText += `\n--- SOURCE: ${fileObj.file.name} ---\n${text}\n`;
                }
            } catch (err) {
                console.error("Critical error during ingestion for file", fileObj.file.name, err);
                allExtractedText += `\n[System Error: Could not parse ${fileObj.file.name}]\n`;
            }
            setProgress(10 + Math.floor(((i + 1) / files.length) * 85));
        }

        setIngestedText(prev => prev + '\n' + allExtractedText);

        setProgress(100);
        setTimeout(() => {
            setUploading(false);
            setFiles(files.map(f => ({ ...f, status: 'complete' })));
        }, 500);
    };

    const formatBytes = (bytes, decimals = 2) => {
        if (!+bytes) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
    };

    return (
        <div className="upload-root animate-fade-in">
            <div className="upload-header">
                <h2>LLM Data Ingestion</h2>
                <p>Manually feed case files, transcripts, and financial records into the NEXUS Engine.</p>
            </div>

            <div className="upload-container">
                {/* Left Side: Upload Zone */}
                <div className="upload-zone-wrapper">
                    <form
                        className={`upload-zone glass-panel ${dragActive ? 'drag-active' : ''}`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                    >
                        <input
                            type="file"
                            id="file-upload"
                            multiple
                            onChange={handleChange}
                            className="file-input"
                        />
                        <label htmlFor="file-upload" className="upload-label">
                            <div className="upload-icon-wrapper pulse">
                                <UploadCloud size={48} />
                            </div>
                            <h3>Drag & Drop Files Here</h3>
                            <p>or click to browse local secure storage</p>
                            <div className="support-text">
                                Supported formats: PDF, DOCX, CSV, TXT, JSON (Max 500MB)
                            </div>
                        </label>
                    </form>

                    {/* Upload Action */}
                    <div className="upload-action">
                        <button
                            className={`btn-primary ${files.length === 0 || uploading ? 'disabled' : ''}`}
                            onClick={processUploads}
                            disabled={files.length === 0 || uploading}
                        >
                            <Server size={18} />
                            {uploading ? 'Processing Data...' : 'Begin Secure Ingestion'}
                        </button>
                        {uploading && (
                            <div className="progress-bar-container">
                                <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                                <span className="progress-text">{progress}%</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Side: File Queue */}
                <div className="file-queue glass-panel">
                    <div className="queue-header">
                        <h3>Ingestion Queue</h3>
                        <span className="file-count">{files.length} Files</span>
                    </div>

                    <div className="queue-list">
                        {files.length === 0 ? (
                            <div className="empty-queue">
                                <FileType size={32} opacity={0.3} />
                                <p>No files selected for ingestion.</p>
                            </div>
                        ) : (
                            files.map((fileObj) => (
                                <div key={fileObj.id} className={`file-item ${fileObj.status}`}>
                                    <div className="file-info">
                                        <FileType size={20} className="file-type-icon" />
                                        <div className="file-details">
                                            <span className="file-name">{fileObj.file.name}</span>
                                            <span className="file-size">{formatBytes(fileObj.file.size)}</span>
                                        </div>
                                    </div>

                                    <div className="file-status">
                                        {fileObj.status === 'complete' ? (
                                            <CheckCircle size={18} className="status-icon success" />
                                        ) : fileObj.status === 'error' ? (
                                            <AlertCircle size={18} className="status-icon error" />
                                        ) : fileObj.status === 'uploading' ? (
                                            <div className="loading-spinner"></div>
                                        ) : (
                                            <button className="remove-btn" onClick={() => removeFile(fileObj.id)}>
                                                <X size={16} />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DataUpload;
