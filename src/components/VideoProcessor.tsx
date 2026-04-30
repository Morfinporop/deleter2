import { useState, useRef, useCallback } from 'react';

type FileItem = {
  id: string;
  file: File;
  type: 'video' | 'image';
  status: 'pending' | 'processing' | 'done' | 'error';
  progress: number;
  previewUrl: string;
  outputUrl?: string;
  outputBlob?: Blob;
  error?: string;
};

export default function VideoProcessor() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFilesSelect = (selectedFiles: FileList | null) => {
    if (!selectedFiles) return;
    
    const newFiles: FileItem[] = Array.from(selectedFiles).map(file => {
      const isVideo = file.type.startsWith('video/');
      const isImage = file.type.startsWith('image/');
      
      if (!isVideo && !isImage) return null;
      
      return {
        id: Math.random().toString(36).substr(2, 9),
        file,
        type: isVideo ? 'video' : 'image' as 'video' | 'image',
        status: 'pending' as const,
        progress: 0,
        previewUrl: URL.createObjectURL(file),
      };
    }).filter(Boolean) as FileItem[];
    
    setFiles(prev => [...prev, ...newFiles]);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFilesSelect(e.dataTransfer.files);
  }, []);

  const processFile = async (fileItem: FileItem) => {
    const formData = new FormData();
    formData.append('file', fileItem.file);
    formData.append('type', fileItem.type);

    try {
      setFiles(prev => prev.map(f => 
        f.id === fileItem.id ? { ...f, status: 'processing' as const, progress: 0 } : f
      ));

      const response = await fetch('/api/process', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Processing failed');

      const blob = await response.blob();
      const outputUrl = URL.createObjectURL(blob);

      setFiles(prev => prev.map(f => 
        f.id === fileItem.id ? { 
          ...f, 
          status: 'done' as const, 
          progress: 100, 
          outputUrl, 
          outputBlob: blob 
        } : f
      ));
    } catch (error) {
      setFiles(prev => prev.map(f => 
        f.id === fileItem.id ? { 
          ...f, 
          status: 'error' as const, 
          error: error instanceof Error ? error.message : 'Unknown error' 
        } : f
      ));
    }
  };

  const processAll = () => {
    files.filter(f => f.status === 'pending').forEach(processFile);
  };

  const removeFile = (id: string) => {
    setFiles(prev => {
      const file = prev.find(f => f.id === id);
      if (file?.previewUrl) URL.revokeObjectURL(file.previewUrl);
      if (file?.outputUrl) URL.revokeObjectURL(file.outputUrl);
      return prev.filter(f => f.id !== id);
    });
  };

  const downloadFile = (fileItem: FileItem) => {
    if (!fileItem.outputBlob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(fileItem.outputBlob);
    const ext = fileItem.type === 'video' ? 'webm' : 'png';
    const baseName = fileItem.file.name.replace(/\.[^/.]+$/, '');
    a.download = `${baseName}_no_bg.${ext}`;
    a.click();
  };

  const downloadAll = () => {
    files.filter(f => f.status === 'done' && f.outputBlob).forEach(downloadFile);
  };

  return (
    <section id="tool" style={{ padding: '80px 24px', position: 'relative' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(0,255,136,0.06)', border: '1px solid rgba(0,255,136,0.15)',
            borderRadius: '100px', padding: '5px 14px', marginBottom: '20px',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="3" fill="#00ff88"/>
              <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="#00ff88" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span style={{ fontSize: '11px', color: '#00ff88', fontWeight: 600, letterSpacing: '0.1em' }}>AI PROCESSING</span>
          </div>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800,
            color: '#fff', fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: '-0.03em',
          }}>
            Remove Background with <span className="gradient-text">Real AI</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '16px', marginTop: '12px' }}>
            Upload multiple files • Processed on server • 100% Free Forever
          </p>
        </div>

        {/* Upload Zone */}
        {files.length === 0 && (
          <div
            onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current?.click()}
            style={{
              minHeight: '450px',
              borderRadius: '24px',
              border: `2px dashed ${isDragging ? 'rgba(0,255,136,0.6)' : 'rgba(0,255,136,0.15)'}`,
              background: isDragging ? 'rgba(0,255,136,0.04)' : 'rgba(0,0,0,0.3)',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              position: 'relative', overflow: 'hidden',
            }}
            className="glass"
          >
            <div style={{
              width: '100px', height: '100px', borderRadius: '24px',
              background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '32px',
            }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" stroke="#00ff88" strokeWidth="2" strokeLinecap="round"/>
                <polyline points="17 8 12 3 7 8" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="12" y1="3" x2="12" y2="15" stroke="#00ff88" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#fff', marginBottom: '12px', fontFamily: "'Space Grotesk', sans-serif" }}>
              Upload Multiple Files
            </h3>
            <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.4)', marginBottom: '32px', maxWidth: '400px', textAlign: 'center', lineHeight: 1.6 }}>
              Select multiple videos and images for batch processing. All files processed on server with professional quality.
            </p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {['MP4', 'WebM', 'MOV', 'PNG', 'JPG'].map(fmt => (
                <span key={fmt} style={{
                  padding: '6px 16px', borderRadius: '100px',
                  background: 'rgba(0,255,136,0.06)',
                  border: '1px solid rgba(0,255,136,0.12)',
                  fontSize: '12px', color: 'rgba(255,255,255,0.5)',
                  fontFamily: 'monospace', fontWeight: 600,
                }}>{fmt}</span>
              ))}
            </div>
            <input 
              ref={fileRef} 
              type="file" 
              accept="video/*,image/*" 
              multiple
              style={{ display: 'none' }}
              onChange={e => handleFilesSelect(e.target.files)} 
            />
          </div>
        )}

        {/* Files Grid */}
        {files.length > 0 && (
          <>
            <div style={{ marginBottom: '24px', display: 'flex', gap: '12px', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                onClick={() => fileRef.current?.click()}
                style={{
                  padding: '12px 24px', borderRadius: '8px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#fff', cursor: 'pointer',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600, fontSize: '14px',
                  display: 'flex', alignItems: 'center', gap: '8px',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Add More Files
              </button>
              
              <div style={{ display: 'flex', gap: '12px' }}>
                <button onClick={processAll} className="btn-primary" style={{ padding: '12px 32px', fontSize: '14px' }}>
                  Process All ({files.filter(f => f.status === 'pending').length})
                </button>
                {files.some(f => f.status === 'done') && (
                  <button onClick={downloadAll} className="btn-secondary" style={{ padding: '12px 32px', fontSize: '14px' }}>
                    Download All
                  </button>
                )}
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '20px',
            }}>
              {files.map(fileItem => (
                <div key={fileItem.id} className="glass" style={{ borderRadius: '16px', overflow: 'hidden', position: 'relative' }}>
                  {/* Preview */}
                  <div style={{ height: '200px', background: '#000', position: 'relative' }} className={fileItem.outputUrl ? 'checkered' : ''}>
                    {fileItem.type === 'video' ? (
                      <video 
                        src={fileItem.outputUrl || fileItem.previewUrl} 
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                        muted
                        loop
                        onMouseEnter={e => (e.target as HTMLVideoElement).play()}
                        onMouseLeave={e => (e.target as HTMLVideoElement).pause()}
                      />
                    ) : (
                      <img 
                        src={fileItem.outputUrl || fileItem.previewUrl} 
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
                        alt="" 
                      />
                    )}
                    
                    {/* Status badge */}
                    <div style={{
                      position: 'absolute', top: '12px', right: '12px',
                      padding: '4px 12px', borderRadius: '100px',
                      background: fileItem.status === 'done' ? 'rgba(0,255,136,0.2)' : 
                                 fileItem.status === 'error' ? 'rgba(255,60,60,0.2)' :
                                 fileItem.status === 'processing' ? 'rgba(255,200,0,0.2)' : 
                                 'rgba(255,255,255,0.1)',
                      border: `1px solid ${fileItem.status === 'done' ? '#00ff88' : 
                                          fileItem.status === 'error' ? '#ff6b6b' :
                                          fileItem.status === 'processing' ? '#ffc800' :
                                          'rgba(255,255,255,0.2)'}`,
                      fontSize: '10px', fontWeight: 700,
                      color: fileItem.status === 'done' ? '#00ff88' :
                             fileItem.status === 'error' ? '#ff6b6b' :
                             fileItem.status === 'processing' ? '#ffc800' :
                             'rgba(255,255,255,0.5)',
                      letterSpacing: '0.05em',
                    }}>
                      {fileItem.status === 'done' ? '✓ DONE' :
                       fileItem.status === 'error' ? '✗ ERROR' :
                       fileItem.status === 'processing' ? `${fileItem.progress}%` :
                       'PENDING'}
                    </div>
                  </div>

                  {/* Info */}
                  <div style={{ padding: '16px' }}>
                    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '8px', fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {fileItem.file.name}
                    </div>
                    
                    {fileItem.status === 'error' && (
                      <div style={{ fontSize: '11px', color: '#ff6b6b', marginBottom: '8px' }}>
                        {fileItem.error}
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: '8px' }}>
                      {fileItem.status === 'pending' && (
                        <button
                          onClick={() => processFile(fileItem)}
                          style={{
                            flex: 1, padding: '8px', borderRadius: '6px',
                            background: 'rgba(0,255,136,0.1)',
                            border: '1px solid rgba(0,255,136,0.3)',
                            color: '#00ff88', fontSize: '12px', fontWeight: 600,
                            cursor: 'pointer', fontFamily: "'Space Grotesk', sans-serif",
                          }}
                        >
                          Process
                        </button>
                      )}
                      
                      {fileItem.status === 'done' && (
                        <button
                          onClick={() => downloadFile(fileItem)}
                          style={{
                            flex: 1, padding: '8px', borderRadius: '6px',
                            background: 'rgba(0,255,136,0.1)',
                            border: '1px solid rgba(0,255,136,0.3)',
                            color: '#00ff88', fontSize: '12px', fontWeight: 600,
                            cursor: 'pointer', fontFamily: "'Space Grotesk', sans-serif",
                          }}
                        >
                          Download
                        </button>
                      )}
                      
                      <button
                        onClick={() => removeFile(fileItem.id)}
                        style={{
                          padding: '8px 12px', borderRadius: '6px',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          color: 'rgba(255,255,255,0.4)', fontSize: '12px',
                          cursor: 'pointer',
                        }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                          <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2"/>
                          <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
