import React, { forwardRef } from 'react';

const Textarea = forwardRef(({ label, id, name, error, ...props }, ref) => {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-text font-medium mb-2">
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        ref={ref}
        rows="5"
        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
          error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
        }`}
        {...props}
      ></textarea>
      {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
    </div>
  );
});

Textarea.displayName = 'Textarea'; // Add display name for better debugging

export default Textarea;