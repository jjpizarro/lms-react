import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import CourseForm from './CourseForm';

describe('CourseForm', () => {
  it('shows validation errors when required fields are missing', async () => {
    const user = userEvent.setup();
    render(<CourseForm onCreate={vi.fn()} onReplace={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: /crear con post/i }));

    expect(screen.getByText('El título del curso es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('La descripción debe tener mínimo 20 caracteres.')).toBeInTheDocument();
    expect(screen.getByText('El instructor es obligatorio.')).toBeInTheDocument();
  });

  it('calls onCreate when the form is valid', async () => {
    const user = userEvent.setup();
    const onCreate = vi.fn().mockResolvedValue(undefined);

    render(<CourseForm onCreate={onCreate} onReplace={vi.fn()} />);

    await user.type(screen.getByLabelText(/título/i), 'React con Vite');
    await user.type(screen.getByLabelText(/descripción/i), 'Curso completo para aprender React consultando una API externa.');
    await user.type(screen.getByLabelText(/instructor/i), 'Laura Gómez');
    await user.click(screen.getByRole('button', { name: /crear con post/i }));

    expect(onCreate).toHaveBeenCalledWith(expect.objectContaining({
      title: 'React con Vite',
      instructor: 'Laura Gómez'
    }));
  });
});
