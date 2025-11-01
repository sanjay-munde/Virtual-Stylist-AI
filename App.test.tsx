
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

jest.mock('./services/geminiService', () => ({
  generateOutfitImage: jest.fn(() => Promise.resolve('')),
}));

describe('App component', () => {
  it('should revoke the object URL when a new image is selected', async () => {
    const revokeObjectURL = jest.fn();
    const createObjectURL = jest.fn((file) => `blob:${file.name}`);
    global.URL.revokeObjectURL = revokeObjectURL;
    global.URL.createObjectURL = createObjectURL;

    render(<App />);

    const fileInput = document.querySelector('input[type="file"]');
    if (!fileInput) {
      throw new Error('File input not found');
    }

    const file1 = new File(['file1'], 'file1.png', { type: 'image/png' });
    const file2 = new File(['file2'], 'file2.png', { type: 'image/png' });

    fireEvent.change(fileInput, { target: { files: [file1] } });

    await waitFor(() => {
      const img = document.querySelector('img');
      expect(img).toBeInTheDocument();
      expect(img?.src).toContain('blob:');
    });

    fireEvent.change(fileInput, { target: { files: [file2] } });

    await waitFor(() => {
      expect(revokeObjectURL).toHaveBeenCalledTimes(1);
      expect(revokeObjectURL).toHaveBeenCalledWith('blob:file1.png');
    });
  });
});
