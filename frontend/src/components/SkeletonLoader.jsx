import React from 'react';

export const TableRowSkeleton = ({ rows = 5 }) => {
  return (
    <>
      {Array.from({ length: rows }).map((_, index) => (
        <tr key={index} className="border-b border-slate-100 dark:border-slate-800/60 animate-pulse">
          <td className="px-6 py-4">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-28"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-36"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-24"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-48"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-full w-24"></div>
          </td>
          <td className="px-6 py-4">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-28"></div>
          </td>
          <td className="px-6 py-4 text-right">
            <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-xl w-16 ml-auto"></div>
          </td>
        </tr>
      ))}
    </>
  );
};

export const CardSkeleton = () => {
  return (
    <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-24"></div>
        <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
      </div>
      <div className="mt-4 h-8 bg-slate-200 dark:bg-slate-800 rounded w-16"></div>
      <div className="mt-2 h-3 bg-slate-200 dark:bg-slate-800 rounded w-32"></div>
    </div>
  );
};
