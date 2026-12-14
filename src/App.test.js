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
  window.localStorage.clear();
  document.documentElement.classList.remove('dark');
  if (originalFetch) {
    global.fetch = originalFetch;
  } else {
    delete global.fetch;
  }
  window.history.pushState({}, '', '/');
});

test('theme toggle switches modes and remembers the selection', () => {
  render(<App />);

  expect(document.documentElement).toHaveClass('dark');
  fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));

  expect(document.documentElement).not.toHaveClass('dark');
  expect(window.localStorage.getItem('theme')).toBe('light');
  expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toBeInTheDocument();
});

test('Contact navigation targets the email message section', () => {
  render(<App />);

  expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/#contact');
  expect(screen.getByRole('heading', { name: "Let's work together" })).toBeInTheDocument();
  expect(screen.getByLabelText('Name')).toBeRequired();
  expect(screen.getByLabelText('Email')).toBeRequired();
  expect(screen.getByLabelText('Message')).toBeRequired();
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
