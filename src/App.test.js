import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const projects = [
  {
    id: 1,
    title: 'Sample project',
    description: 'Project description',
    images: [
      '/sample-project-1.png',
      '/sample-project-2.png',
      '/sample-project-3.png',
    ],
  },
];

const originalFetch = global.fetch;

afterEach(() => {
  if (originalFetch) {
    global.fetch = originalFetch;
  } else {
    delete global.fetch;
  }
  window.history.pushState({}, '', '/');
});

test('Read More opens the selected project detail page', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: jest.fn().mockResolvedValue(projects),
  });

  render(<App />);

  const readMoreLink = await screen.findByRole('link', { name: /read more/i });
  expect(readMoreLink).toHaveAttribute('href', '/projects/1');
  fireEvent.click(readMoreLink);

  expect(
    await screen.findByRole('heading', { level: 1, name: 'Sample project' })
  ).toBeInTheDocument();
  expect(screen.getByText('Project description')).toBeInTheDocument();
  expect(
    screen.getByRole('img', { name: 'Sample project screenshot 1' })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Next image' }));
  expect(
    screen.getByRole('img', { name: 'Sample project screenshot 2' })
  ).toBeInTheDocument();
});
