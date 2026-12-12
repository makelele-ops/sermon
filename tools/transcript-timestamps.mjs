// 본문 구간 앞의 시각을 검사합니다. 제목/영상 URL에만 있는 시간은 세지 않습니다.
export function hasTranscriptTimestamps(text) {
  const markers = String(text).match(/^\s*(?:\[(?:\d+:)?\d{1,2}:\d{2}\]|(?:\d+:)?\d{1,2}:\d{2}(?:[.,]\d+)?\s*(?:-->|[-–~]))/gm) || [];
  return markers.length >= 2;
}

export function validateTranscriptTimestamps(weekId, text, warn = console.warn) {
  if (hasTranscriptTimestamps(text)) return;
  // 이미 저장된 누락본만 허용합니다. 원본 자막으로 복구하기 전까지 경고합니다.
  if (weekId === "2026-10-25") {
    warn("주의: 2026-10-25 설교 자막에는 구간별 타임스탬프가 없습니다. 원본 자막 확인 후 복구가 필요합니다.");
    return;
  }
  throw new Error(`${weekId} 설교 자막에 구간별 타임스탬프가 없습니다. 원본 자막의 [분:초] 또는 SRT/VTT 시간 표시를 본문과 함께 보관하세요. 시간을 추정해서 넣지 마세요.`);
}
