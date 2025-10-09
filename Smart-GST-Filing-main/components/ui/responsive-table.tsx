import * as React from "react"
import { cn } from "@/lib/utils"

// Enhanced responsive table component with improved mobile support
const ResponsiveTable = React.forwardRef<
  HTMLTableElement,
  React.HTMLAttributes<HTMLTableElement> & {
    containerClassName?: string;
  }
>(({ className, containerClassName, ...props }, ref) => (
  <div className={cn("relative w-full", containerClassName)}>
    {/* Horizontal scroll with improved touch support */}
    <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
      {/* Table wrapper with minimum width for mobile */}
      <div className="min-w-[600px] lg:min-w-full">
        <table
          ref={ref}
          className={cn("w-full caption-bottom text-sm border-collapse table-fixed lg:table-auto", className)}
          {...props}
        />
      </div>
    </div>
  </div>
))
ResponsiveTable.displayName = "ResponsiveTable"

const ResponsiveTableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead 
    ref={ref} 
    className={cn(
      "bg-gray-50/50 [&_tr]:border-b [&_tr]:border-gray-200 sticky top-0 z-10", 
      className
    )} 
    {...props} 
  />
))
ResponsiveTableHeader.displayName = "ResponsiveTableHeader"

const ResponsiveTableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody
    ref={ref}
    className={cn("[&_tr:last-child]:border-0 bg-white", className)}
    {...props}
  />
))
ResponsiveTableBody.displayName = "ResponsiveTableBody"

const ResponsiveTableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      "border-b border-gray-100 transition-colors hover:bg-gray-50/50 data-[state=selected]:bg-blue-50", 
      className
    )}
    {...props}
  />
))
ResponsiveTableRow.displayName = "ResponsiveTableRow"

const ResponsiveTableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement> & {
    priority?: 'high' | 'medium' | 'low';
    hideOnMobile?: boolean;
    hideOnTablet?: boolean;
  }
>(({ className, priority = 'medium', hideOnMobile, hideOnTablet, ...props }, ref) => {
  const visibilityClasses = cn(
    hideOnMobile && "hidden sm:table-cell",
    hideOnTablet && "hidden md:table-cell"
  );
  
  return (
    <th
      ref={ref}
      className={cn(
        "h-12 px-4 text-left align-middle font-semibold text-gray-900 [&:has([role=checkbox])]:pr-0 whitespace-nowrap",
        priority === 'high' && "font-bold",
        priority === 'low' && "font-medium text-gray-600",
        visibilityClasses,
        className
      )}
      {...props}
    />
  )
})
ResponsiveTableHead.displayName = "ResponsiveTableHead"

const ResponsiveTableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement> & {
    priority?: 'high' | 'medium' | 'low';
    hideOnMobile?: boolean;
    hideOnTablet?: boolean;
    truncate?: boolean;
  }
>(({ className, priority = 'medium', hideOnMobile, hideOnTablet, truncate, ...props }, ref) => {
  const visibilityClasses = cn(
    hideOnMobile && "hidden sm:table-cell",
    hideOnTablet && "hidden md:table-cell"
  );
  
  return (
    <td
      ref={ref}
      className={cn(
        "p-4 align-middle [&:has([role=checkbox])]:pr-0",
        truncate && "max-w-0 truncate",
        visibilityClasses,
        className
      )}
      {...props}
    />
  )
})
ResponsiveTableCell.displayName = "ResponsiveTableCell"

// Mobile-friendly stacked card layout for table data
const MobileTableCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    data: Record<string, any>;
    keyMapping: Record<string, string>;
    actions?: React.ReactNode;
  }
>(({ className, data, keyMapping, actions, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "block md:hidden bg-white rounded-xl border border-gray-200 p-4 shadow-sm mb-3",
      className
    )}
    {...props}
  >
    <div className="space-y-2">
      {Object.entries(keyMapping).map(([key, label]) => {
        if (!data[key]) return null;
        return (
          <div key={key} className="flex justify-between items-start">
            <span className="text-sm font-medium text-gray-600 min-w-0 flex-shrink-0">{label}:</span>
            <span className="text-sm text-gray-900 text-right ml-2 truncate">{data[key]}</span>
          </div>
        );
      })}
      {actions && (
        <div className="pt-3 border-t border-gray-100 flex justify-end">
          {actions}
        </div>
      )}
    </div>
  </div>
))
MobileTableCard.displayName = "MobileTableCard"

export {
  ResponsiveTable,
  ResponsiveTableHeader,
  ResponsiveTableBody,
  ResponsiveTableHead,
  ResponsiveTableRow,
  ResponsiveTableCell,
  MobileTableCard,
}