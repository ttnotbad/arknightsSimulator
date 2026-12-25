export type DragPayload =
  | { kind: 'pool'; operatorId: string }
  | { kind: 'unit'; uid: string }

const MIME = 'application/x-Arknights-drag'

export function setDragPayload(dataTransfer: DataTransfer, payload: DragPayload) {
  dataTransfer.setData(MIME, JSON.stringify(payload))
  dataTransfer.setData('text/plain', JSON.stringify(payload))
  dataTransfer.effectAllowed = 'copyMove'
}

export function readDragPayload(dataTransfer: DataTransfer): DragPayload | null {
  const raw = dataTransfer.getData(MIME) || dataTransfer.getData('text/plain')
  if (!raw) return null
  try {
    const payload = JSON.parse(raw) as DragPayload
    if (payload.kind === 'pool' && payload.operatorId) return payload
    if (payload.kind === 'unit' && payload.uid) return payload
    return null
  } catch {
    return null
  }
}
