"use client";


import AuthRightBar from '@/components/AuthRightBar';

const SplitAuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-screen flex flex-col lg:flex-row lg:gap-x-4 p-5">

      {/* Form Section (Left on Desktop) */}
      <div className="lg:w-1/2 order-2 lg:order-1 lg:overflow-y-auto scrollbar-hide">
        {children}
      </div>

      {/* Hero Section (Right on Desktop) */}
      <div className="hidden lg:block lg:w-1/2 order-1 lg:order-2">
        <AuthRightBar />
      </div>

    </div>
  )
}

export default SplitAuthLayout;