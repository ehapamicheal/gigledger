import React from 'react';

export default function SimpleAuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen w-full bg-white px-5 pb-5 pt-5">
            {children}
        </div>
    );
}
