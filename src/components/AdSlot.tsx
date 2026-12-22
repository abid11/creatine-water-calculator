import React from 'react';

/**
 * Future Google AdSense integration slot.
 * Stays completely collapsed (renders null, zero visible empty space or placeholder text)
 * until a real publisher ID is configured after site approval.
 */
const ADSENSE_CONFIGURED = false;

interface AdSlotProps {
  slotId: string;
  format?: 'auto' | 'horizontal' | 'rectangle';
}

export const AdSlot: React.FC<AdSlotProps> = ({ slotId: _slotId, format: _format = 'auto' }) => {
  if (!ADSENSE_CONFIGURED) {
    return null;
  }

  return (
    <div className="my-8 no-print" data-ad-slot={_slotId} data-ad-format={_format}>
      {/* Populate with <ins class="adsbygoogle" ... /> once publisher ID is approved */}
    </div>
  );
};
