import { render, screen, fireEvent } from '@testing-library/react';
import Homepage from '@/app/page';

// Jest has no image loader here.
jest.mock('@/assets/home/hero.png', () => ({ src: '/home/hero.png', width: 1, height: 1 }), { virtual: true });
jest.mock('@/assets/home/about-large.jpg', () => ({ src: '/home/about-large.jpg', width: 1, height: 1 }), { virtual: true });
jest.mock('@/assets/home/about-small-1.jpg', () => ({ src: '/home/about-small-1.jpg', width: 1, height: 1 }), { virtual: true });
jest.mock('@/assets/home/about-small-2.jpg', () => ({ src: '/home/about-small-2.jpg', width: 1, height: 1 }), { virtual: true });
jest.mock('@/assets/home/blog-2.jpg', () => ({ src: '/home/blog-2.jpg', width: 1, height: 1 }), { virtual: true });
jest.mock('@/assets/home/blog-3.jpg', () => ({ src: '/home/blog-3.jpg', width: 1, height: 1 }), { virtual: true });
jest.mock('@/assets/home/media-bg.jpg', () => ({ src: '/home/media-bg.jpg', width: 1, height: 1 }), { virtual: true });
jest.mock('@/assets/media-speaking/cta-webinar-april-2026.jpg', () => ({ src: '/media-speaking/cta-webinar-april-2026.jpg', width: 1, height: 1 }), { virtual: true });

beforeAll(() => {
  window.matchMedia = jest.fn().mockReturnValue({ matches: true }) as unknown as typeof window.matchMedia;
});

describe('Home page achievements', () => {
  it('keeps every milestone in the page, newest first', () => {
    render(<Homepage />);
    const dates = screen.getByText(/BitPinas/).closest('section')!.querySelectorAll('ol li span.font-darker');
    expect(dates).toHaveLength(27);
    expect(dates[0].textContent).toBe('Dec 2026');
    expect(dates[26].textContent).toBe('2020');
  });

  it('opens and closes the older ones with See more', () => {
    Element.prototype.scrollIntoView = jest.fn();
    render(<Homepage />);
    const button = screen.getByRole('button', { name: 'See more (21)' });
    expect(button).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(button).toHaveTextContent('See less');

    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });
});
