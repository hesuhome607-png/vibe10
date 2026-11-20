export const storageUsage = {
  usedGb: 42.5,
  totalGb: 100,
}

export const sharedUsers = [
  { id: 'u1', name: '김하늘', initial: '하', color: 'mint' },
  { id: 'u2', name: '이봄', initial: '봄', color: 'pink' },
  { id: 'u3', name: '박구름', initial: '구', color: 'lavender' },
  { id: 'u4', name: '최여름', initial: '여', color: 'yellow' },
]

export const folders = [
  { id: 'f1', name: '여행 사진', color: 'sky', fileCount: 128, sizeLabel: '3.2GB' },
  { id: 'f2', name: '업무 문서', color: 'mint', fileCount: 54, sizeLabel: '820MB' },
  { id: 'f3', name: '디자인 시안', color: 'pink', fileCount: 21, sizeLabel: '1.1GB' },
  { id: 'f4', name: '음악', color: 'lavender', fileCount: 96, sizeLabel: '2.4GB' },
  { id: 'f5', name: '영상 클립', color: 'yellow', fileCount: 12, sizeLabel: '5.6GB' },
]

export const recentFiles = [
  {
    id: 'file1',
    name: '2026_여름휴가_제주도.zip',
    type: 'archive',
    sizeLabel: '482MB',
    modifiedLabel: '방금 전',
    sharedWith: ['u1', 'u2'],
  },
  {
    id: 'file2',
    name: '제품소개서_v3.pdf',
    type: 'pdf',
    sizeLabel: '12MB',
    modifiedLabel: '10분 전',
    sharedWith: ['u3'],
  },
  {
    id: 'file3',
    name: '팀_로고_시안.png',
    type: 'image',
    sizeLabel: '3.4MB',
    modifiedLabel: '1시간 전',
    sharedWith: ['u1', 'u2', 'u4'],
  },
  {
    id: 'file4',
    name: '회의록_11월.docx',
    type: 'doc',
    sizeLabel: '540KB',
    modifiedLabel: '어제',
    sharedWith: [],
  },
  {
    id: 'file5',
    name: '발표영상_최종.mp4',
    type: 'video',
    sizeLabel: '1.1GB',
    modifiedLabel: '2일 전',
    sharedWith: ['u3', 'u4'],
  },
]
