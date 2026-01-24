'use client';

import useCanvasCursor from '@/app/hooks/useCanvaCursor';

const CanvasCursor = () => {
  useCanvasCursor();

  return <canvas className='pointer-events-none fixed inset-0 lg:inline md:hidden sm:hidden' id='canvas' />;
};
export default CanvasCursor;
