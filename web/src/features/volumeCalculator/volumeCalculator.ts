export type VolumeShape = 'BOX' | 'CYLINDER'

export interface BoxDimensions {
  length: number
  width: number
  height: number
}

export interface CylinderDimensions {
  diameter: number
  height: number
}

export function getBoxFormulaLabel(): string {
  return 'Comprimento × largura × altura'
}

export function getCylinderFormulaLabel(): string {
  return 'π × raio² × altura'
}

export function calculateBoxVolume({ length, width, height }: BoxDimensions): number {
  return length * width * height
}

export function calculateCylinderVolume({ diameter, height }: CylinderDimensions): number {
  const radius = diameter / 2
  return Math.PI * radius * radius * height
}

export function formatVolumeMm3(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}
