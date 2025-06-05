export interface MediaInfo {
  type: 'image' | '3d' | 'audio' | 'video' | 'unknown'
  extension: string
  canPreview: boolean
}

export const getMediaInfo = (filename: string): MediaInfo => {
  const extension = filename.toLowerCase().split('.').pop() || ''

  // Image formats
  const imageFormats = [
    'png',
    'jpg',
    'jpeg',
    'gif',
    'svg',
    'webp',
    'bmp',
    'tiff',
  ]
  if (imageFormats.includes(extension)) {
    return { type: 'image', extension, canPreview: true }
  }

  // 3D model formats - split by web compatibility
  const webCompatible3DFormats = ['glb', 'gltf'] // Only these work with model-viewer
  const other3DFormats = ['obj', 'fbx', 'dae', 'stl', '3ds'] // These need different viewers

  if (webCompatible3DFormats.includes(extension)) {
    return { type: '3d', extension, canPreview: true }
  }

  if (other3DFormats.includes(extension)) {
    return { type: '3d', extension, canPreview: false } // Recognized as 3D but not previewable
  }

  // Audio formats
  const audioFormats = ['mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a']
  if (audioFormats.includes(extension)) {
    return { type: 'audio', extension, canPreview: true }
  }

  // Video formats
  const videoFormats = ['mp4', 'webm', 'avi', 'mov', 'mkv']
  if (videoFormats.includes(extension)) {
    return { type: 'video', extension, canPreview: true }
  }

  return { type: 'unknown', extension, canPreview: false }
}

export const getPreviewIcon = (mediaInfo: MediaInfo): string => {
  switch (mediaInfo.type) {
    case 'image':
      return '🖼️'
    case '3d':
      return '🎮'
    case 'audio':
      return '🎵'
    case 'video':
      return '🎬'
    default:
      return '📄'
  }
}

export const canPreviewInModal = (filename: string): boolean => {
  const mediaInfo = getMediaInfo(filename)
  return mediaInfo.canPreview
}
