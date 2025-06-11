export interface MediaInfo {
  type: 'image' | '3d' | 'audio' | 'video' | 'unknown'
  extension: string
  canPreview: boolean
  canInlinePreview?: boolean
  formatPriority?: number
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

  // 3D model formats with priority order for filtering
  const get3DFormatInfo = (ext: string) => {
    const formatData: Record<string, { priority: number; canInline: boolean; canPreview: boolean }> = {
      'glb': { priority: 1, canInline: true, canPreview: true },
      'gltf': { priority: 1, canInline: true, canPreview: true },
      'obj': { priority: 2, canInline: true, canPreview: true },
      'fbx': { priority: 3, canInline: true, canPreview: true },
      'stl': { priority: 4, canInline: true, canPreview: true },
      'dae': { priority: 5, canInline: false, canPreview: false },
      '3ds': { priority: 6, canInline: false, canPreview: false },
    }
    return formatData[ext] || null
  }

  const format3DInfo = get3DFormatInfo(extension)
  if (format3DInfo) {
    return { 
      type: '3d', 
      extension, 
      canPreview: format3DInfo.canPreview,
      canInlinePreview: format3DInfo.canInline,
      formatPriority: format3DInfo.priority
    }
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

export const canInlinePreview = (filename: string): boolean => {
  const mediaInfo = getMediaInfo(filename)
  return mediaInfo.canInlinePreview || false
}

export const is3DModel = (filename: string): boolean => {
  const mediaInfo = getMediaInfo(filename)
  return mediaInfo.type === '3d'
}

export const get3DFormatPriority = (filename: string): number => {
  const mediaInfo = getMediaInfo(filename)
  return mediaInfo.formatPriority || 999
}

// Filter and sort 3D models by priority (GLB/GLTF → OBJ → FBX → STL → others)
export const filter3DModelsByPriority = (filenames: string[]): string[] => {
  return filenames
    .filter(is3DModel)
    .sort((a, b) => get3DFormatPriority(a) - get3DFormatPriority(b))
}

// Get the best 3D model from a list based on format priority
export const getBest3DModel = (filenames: string[]): string | null => {
  const sorted3DModels = filter3DModelsByPriority(filenames)
  return sorted3DModels.length > 0 ? sorted3DModels[0] : null
}

// Filter by file type categories
export const filterFilesByType = (filenames: string[], typeFilter: string): string[] => {
  return filenames.filter(filename => {
    const mediaInfo = getMediaInfo(filename)
    
    switch (typeFilter) {
      case 'all':
        return true
      case 'images':
        return mediaInfo.type === 'image'
      case '3d-all':
        return mediaInfo.type === '3d'
      case '3d-glb':
        return mediaInfo.type === '3d' && (mediaInfo.extension === 'glb' || mediaInfo.extension === 'gltf')
      case '3d-obj':
        return mediaInfo.type === '3d' && mediaInfo.extension === 'obj'
      case '3d-fbx':
        return mediaInfo.type === '3d' && mediaInfo.extension === 'fbx'
      case '3d-stl':
        return mediaInfo.type === '3d' && mediaInfo.extension === 'stl'
      case 'audio':
        return mediaInfo.type === 'audio'
      case 'video':
        return mediaInfo.type === 'video'
      case 'other':
        return !['image', '3d', 'audio', 'video'].includes(mediaInfo.type)
      default:
        return true
    }
  })
}

// Get available file types from a list of filenames
export const getAvailableFileTypes = (filenames: string[]): Array<{value: string, label: string, count: number}> => {
  const typeCounts = {
    all: filenames.length,
    images: 0,
    '3d-all': 0,
    '3d-glb': 0,
    '3d-obj': 0,
    '3d-fbx': 0,
    '3d-stl': 0,
    audio: 0,
    video: 0,
    other: 0
  }

  filenames.forEach(filename => {
    const mediaInfo = getMediaInfo(filename)
    
    switch (mediaInfo.type) {
      case 'image':
        typeCounts.images++
        break
      case '3d':
        typeCounts['3d-all']++
        if (mediaInfo.extension === 'glb' || mediaInfo.extension === 'gltf') {
          typeCounts['3d-glb']++
        } else if (mediaInfo.extension === 'obj') {
          typeCounts['3d-obj']++
        } else if (mediaInfo.extension === 'fbx') {
          typeCounts['3d-fbx']++
        } else if (mediaInfo.extension === 'stl') {
          typeCounts['3d-stl']++
        }
        break
      case 'audio':
        typeCounts.audio++
        break
      case 'video':
        typeCounts.video++
        break
      default:
        typeCounts.other++
        break
    }
  })

  const typeOptions = [
    { value: '3d-glb', label: 'GLB/GLTF', count: typeCounts['3d-glb'] },
    { value: 'images', label: 'Images', count: typeCounts.images },
    { value: '3d-all', label: '3D', count: typeCounts['3d-all'] },
    { value: '3d-obj', label: 'OBJ', count: typeCounts['3d-obj'] },
    { value: '3d-fbx', label: 'FBX', count: typeCounts['3d-fbx'] },
    { value: '3d-stl', label: 'STL', count: typeCounts['3d-stl'] },
    { value: 'audio', label: 'Audio', count: typeCounts.audio },
    { value: 'video', label: 'Video', count: typeCounts.video },
    { value: 'other', label: 'Other', count: typeCounts.other }
  ]

  // Only return types that have files
  return typeOptions.filter(option => option.count > 0)
}
