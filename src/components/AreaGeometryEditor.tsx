import { useState } from 'react';
import { NumberInput, SimpleGrid, Text } from '@mantine/core';
import type { Rect } from './PdfViewer';
import { getAreaGeometryRange, type AreaGeometryField } from '../lib/areaGeometry';

interface Props {
  rect: Rect;
  onChange: (field: AreaGeometryField, value: number) => void;
}

const FIELDS: { field: AreaGeometryField; label: string }[] = [
  { field: 'x', label: 'X / left (%)' },
  { field: 'y', label: 'Y / top (%)' },
  { field: 'width', label: 'Width (%)' },
  { field: 'height', label: 'Height (%)' },
];

export function AreaGeometryEditor({ rect, onChange }: Props) {
  const [drafts, setDrafts] = useState<Partial<Record<AreaGeometryField, string>>>({});

  const handleChange = (field: AreaGeometryField, value: number | string) => {
    const text = String(value);
    setDrafts(current => ({ ...current, [field]: text }));

    if (text.trim() === '') return;
    const numericValue = Number(text);
    if (Number.isFinite(numericValue)) onChange(field, numericValue);
  };

  const clearDraft = (field: AreaGeometryField) => {
    setDrafts(current => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  return (
    <div onClick={event => event.stopPropagation()}>
      <Text size="xs" fw={600} c="dimmed" mt="xs" mb={4}>
        Position and size
      </Text>
      <SimpleGrid cols={2} spacing="xs">
        {FIELDS.map(({ field, label }) => {
          const range = getAreaGeometryRange(rect, field);
          return (
            <NumberInput
              key={field}
              size="xs"
              label={label}
              value={drafts[field] ?? rect[field]}
              min={range.min}
              max={range.max}
              step={0.1}
              decimalScale={2}
              clampBehavior="none"
              onChange={value => handleChange(field, value)}
              onBlur={() => clearDraft(field)}
            />
          );
        })}
      </SimpleGrid>
    </div>
  );
}
