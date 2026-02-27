'use client';

import * as React from 'react';

// Stub components - resizable panels not used in this project
const ResizablePanelGroup = ({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={className} {...props}>{children}</div>
);

const ResizablePanel = ({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={className} {...props}>{children}</div>
);

const ResizableHandle = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={className} {...props} />
);

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };